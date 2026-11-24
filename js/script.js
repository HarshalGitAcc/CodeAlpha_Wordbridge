/**
 * Wordbridge - JavaScript Logic
 * Production-ready vanilla JavaScript implementation for CodeAlpha Task 1
 */

// ==========================================================================
// 1. Single Source of Truth for Supported Languages & BCP-47 Speech Tags
// ==========================================================================
const SUPPORTED_LANGUAGES = [
    { code: "en", name: "English", bcp47: "en-US" },
    { code: "hi", name: "Hindi", bcp47: "hi-IN" },
    { code: "es", name: "Spanish", bcp47: "es-ES" },
    { code: "fr", name: "French", bcp47: "fr-FR" },
    { code: "de", name: "German", bcp47: "de-DE" },
    { code: "ar", name: "Arabic", bcp47: "ar-SA" },
    { code: "zh", name: "Chinese (Simplified)", bcp47: "zh-CN" },
    { code: "ja", name: "Japanese", bcp47: "ja-JP" },
    { code: "pt", name: "Portuguese", bcp47: "pt-BR" },
    { code: "ru", name: "Russian", bcp47: "ru-RU" }
];

// Default language selections
const DEFAULT_SOURCE_LANG = "en"; // English
const DEFAULT_TARGET_LANG = "hi"; // Hindi

// Maximum character limit enforced by MyMemory free public tier
const MAX_CHARS = 500;

// Flag to track whether an active API request is in progress
let isTranslating = false;

// Timer handle for clearing the temporary "Copied!" badge
let copyStatusTimer = null;

// ==========================================================================
// 2. DOM Elements Selection
// ==========================================================================
const sourceLanguageSelect = document.getElementById("sourceLanguage");
const targetLanguageSelect = document.getElementById("targetLanguage");
const swapBtn = document.getElementById("swapBtn");

const sourceTextInput = document.getElementById("sourceText");
const targetTextInput = document.getElementById("targetText");

const charCountDisplay = document.getElementById("charCount");
const statusMessageDisplay = document.getElementById("statusMessage");
const copyStatusDisplay = document.getElementById("copyStatus");

const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");

// ==========================================================================
// 3. UI State Helpers
// ==========================================================================
/**
 * Sets a user-facing status message with optional styling.
 * @param {string} text - Message to display (empty string clears it)
 * @param {""|"error"|"info"} type - Visual style class
 */
function setStatusMessage(text = "", type = "") {
    statusMessageDisplay.textContent = text;
    statusMessageDisplay.className = text ? `status-message ${type}`.trim() : "status-message";
}

/**
 * Updates action buttons (Copy and Listen) based on whether translated text exists.
 */
function updateOutputActionButtons() {
    const hasTranslation = targetTextInput.value.trim().length > 0;
    copyBtn.disabled = !hasTranslation;
    speakBtn.disabled = !hasTranslation;
}

/**
 * Updates the character count display based on sourceTextInput.
 */
function updateCharacterCount() {
    const currentLength = sourceTextInput.value.length;
    charCountDisplay.textContent = `${currentLength} / ${MAX_CHARS}`;
}

/**
 * Populates a <select> dropdown from the language list.
 */
function populateLanguageDropdown(selectElement, selectedCode) {
    selectElement.innerHTML = "";

    SUPPORTED_LANGUAGES.forEach((lang) => {
        const option = document.createElement("option");
        option.value = lang.code;
        option.textContent = lang.name;
        if (lang.code === selectedCode) {
            option.selected = true;
        }
        selectElement.appendChild(option);
    });
}

/**
 * Validates that source and target languages are different.
 * @returns {boolean} True if languages are valid (different), false otherwise.
 */
function validateLanguagePair() {
    const sourceCode = sourceLanguageSelect.value;
    const targetCode = targetLanguageSelect.value;

    if (sourceCode === targetCode) {
        setStatusMessage("Source and target languages cannot be the same. Please choose different languages.", "error");
        translateBtn.disabled = true;
        return false;
    }

    // Only clear if the current message is the identical-language error
    if (statusMessageDisplay.classList.contains("error") && 
        statusMessageDisplay.textContent.includes("cannot be the same")) {
        setStatusMessage("", "");
    }
    
    if (!isTranslating) {
        translateBtn.disabled = false;
    }
    return true;
}

// ==========================================================================
// 4. Translation Provider Module (MyMemory API)
// ==========================================================================
/**
 * Calls the MyMemory Translation API to translate the given text.
 * All API-specific details (URL endpoint, query formatting, response validation)
 * are isolated inside this single function so providers can be swapped easily.
 *
 * @param {string} text - The text to be translated
 * @param {string} sourceCode - ISO 639-1 code of the source language (e.g. "en")
 * @param {string} targetCode - ISO 639-1 code of the target language (e.g. "hi")
 * @returns {Promise<string>} The translated text
 * @throws {Error} Specific error identifier
 */
async function translateText(text, sourceCode, targetCode) {
    // 1. Build the URL safely using URLSearchParams (prevents URL injection and malformed query strings)
    const baseUrl = "https://api.mymemory.translated.net/get";
    const params = new URLSearchParams({
        q: text,
        langpair: `${sourceCode}|${targetCode}`
    });
    const requestUrl = `${baseUrl}?${params.toString()}`;

    // 2. Network Request (Check network connectivity)
    let response;
    try {
        response = await fetch(requestUrl);
    } catch (networkError) {
        throw new Error("NETWORK_ERROR");
    }

    // 3. HTTP Status Check
    if (!response.ok) {
        throw new Error(`HTTP_ERROR_${response.status}`);
    }

    // 4. Parse JSON
    let data;
    try {
        data = await response.json();
    } catch (parseError) {
        throw new Error("MALFORMED_JSON");
    }

    // 5. Inspect API details and translatedText for specific error patterns
    const apiStatus = Number(data.responseStatus);
    const details = (data.responseDetails || "").toUpperCase();
    const translatedText = data.responseData && data.responseData.translatedText;
    const textUpper = (typeof translatedText === "string" ? translatedText : "").toUpperCase();

    // Case (a): Query length limit exceeded (500 chars)
    if (details.includes("QUERY LENGTH LIMIT EXCEEDED") || textUpper.includes("QUERY LENGTH LIMIT EXCEEDED")) {
        throw new Error("QUERY_LENGTH_EXCEEDED");
    }

    // Case (b): Quota / rate limit exceeded
    if (data.quotaFinished === true ||
        apiStatus === 429 ||
        details.includes("YOU USED ALL AVAILABLE FREE TRANSLATIONS") ||
        textUpper.includes("YOU USED ALL AVAILABLE FREE TRANSLATIONS") ||
        details.includes("MYMEMORY WARNING:") ||
        textUpper.includes("MYMEMORY WARNING:")) {
        throw new Error("QUOTA_EXCEEDED");
    }

    // Case (c): Invalid language pair
    if (details.includes("INVALID SOURCE LANGUAGE") || 
        textUpper.includes("INVALID SOURCE LANGUAGE") ||
        details.includes("INVALID TARGET LANGUAGE") ||
        textUpper.includes("INVALID TARGET LANGUAGE")) {
        throw new Error("INVALID_LANGUAGE_PAIR");
    }

    // General API error if status is not 200
    if (apiStatus !== 200) {
        throw new Error(data.responseDetails || `API_ERROR_${apiStatus}`);
    }

    // Validate translated text is a valid non-empty string
    if (typeof translatedText !== "string" || translatedText.trim() === "") {
        throw new Error("EMPTY_RESPONSE");
    }

    // Decode HTML entities if any (e.g. &#39; -> ', &quot; -> ")
    const parser = new DOMParser();
    const decodedText = parser.parseFromString(translatedText, "text/html").body.textContent || translatedText;

    return decodedText;
}

// ==========================================================================
// 5. Translate Action Handler
// ==========================================================================
async function handleTranslate() {
    if (isTranslating) return;
    if (!validateLanguagePair()) return;

    const trimmedInput = sourceTextInput.value.trim();

    if (!trimmedInput) {
        setStatusMessage("Please enter some text to translate.", "error");
        sourceTextInput.focus();
        return;
    }

    isTranslating = true;
    translateBtn.disabled = true;
    translateBtn.classList.add("is-loading");
    setStatusMessage("Translating your text, please wait...", "info");
    targetTextInput.value = "";
    updateOutputActionButtons();

    const sourceLang = sourceLanguageSelect.value;
    const targetLang = targetLanguageSelect.value;

    try {
        const translation = await translateText(trimmedInput, sourceLang, targetLang);
        targetTextInput.value = translation;
        setStatusMessage("", "");
    } catch (err) {
        console.error("[Wordbridge Translation Error]:", err.message);

        let friendlyMessage = "Translation failed. Please try again in a moment.";

        if (err.message === "NETWORK_ERROR") {
            friendlyMessage = "Unable to connect. Please check your internet connection and try again.";
        } else if (err.message === "QUERY_LENGTH_EXCEEDED") {
            friendlyMessage = "Your text exceeds the 500-character limit. Please shorten your text and try again.";
        } else if (err.message === "QUOTA_EXCEEDED") {
            friendlyMessage = "Daily translation limit reached for this free public service. Please try again later.";
        } else if (err.message === "INVALID_LANGUAGE_PAIR") {
            friendlyMessage = "This language pair is not currently supported. Please select another language.";
        } else if (err.message === "EMPTY_RESPONSE" || err.message === "MALFORMED_JSON") {
            friendlyMessage = "Received an unexpected response from the translation service. Please try again.";
        }

        setStatusMessage(friendlyMessage, "error");
    } finally {
        isTranslating = false;
        translateBtn.classList.remove("is-loading");
        updateOutputActionButtons();
        validateLanguagePair();
    }
}

// ==========================================================================
// 6. Copy to Clipboard (Required)
// ==========================================================================
async function handleCopy() {
    const textToCopy = targetTextInput.value;

    if (!textToCopy || textToCopy.trim() === "") {
        return;
    }

    function showCopyFeedback(msg, isSuccess = true) {
        copyStatusDisplay.textContent = msg;
        copyStatusDisplay.style.color = isSuccess ? "var(--color-success-text)" : "var(--color-error-text)";

        if (copyStatusTimer) {
            clearTimeout(copyStatusTimer);
        }
        copyStatusTimer = setTimeout(() => {
            copyStatusDisplay.textContent = "";
        }, 2500);
    }

    // 1. Modern Clipboard API
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
            await navigator.clipboard.writeText(textToCopy);
            showCopyFeedback("Copied!");
            return;
        } catch (clipboardErr) {
            console.warn("[Wordbridge Clipboard API failed, attempting fallback]:", clipboardErr);
        }
    }

    // 2. Fallback using document.execCommand('copy') for local file:// or legacy contexts
    try {
        targetTextInput.removeAttribute("readonly");
        targetTextInput.select();
        targetTextInput.setSelectionRange(0, 99999);
        const successful = document.execCommand("copy");
        targetTextInput.setAttribute("readonly", true);
        window.getSelection()?.removeAllRanges();

        if (successful) {
            showCopyFeedback("Copied!");
        } else {
            showCopyFeedback("Copy failed", false);
        }
    } catch (fallbackErr) {
        console.error("[Wordbridge Copy fallback failed]:", fallbackErr);
        showCopyFeedback("Copy failed", false);
    }
}

// ==========================================================================
// 7. Optional Features: Swap, Clear & Listen
// ==========================================================================
function handleSwap() {
    const tempLang = sourceLanguageSelect.value;
    sourceLanguageSelect.value = targetLanguageSelect.value;
    targetLanguageSelect.value = tempLang;

    const translatedResult = targetTextInput.value.trim();
    if (translatedResult) {
        sourceTextInput.value = translatedResult;
        targetTextInput.value = "";
        updateCharacterCount();
    }

    updateOutputActionButtons();
    validateLanguagePair();
}

function handleClear() {
    sourceTextInput.value = "";
    targetTextInput.value = "";
    updateCharacterCount();
    setStatusMessage("", "");
    copyStatusDisplay.textContent = "";
    updateOutputActionButtons();
    sourceTextInput.focus();
}

function handleListen() {
    const textToSpeak = targetTextInput.value.trim();
    if (!textToSpeak) return;

    if (!("speechSynthesis" in window)) {
        setStatusMessage("Text-to-speech is not supported in this browser.", "error");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    const currentTargetCode = targetLanguageSelect.value;
    const langObj = SUPPORTED_LANGUAGES.find(l => l.code === currentTargetCode);
    const bcp47Tag = langObj ? langObj.bcp47 : currentTargetCode;
    utterance.lang = bcp47Tag;

    utterance.onstart = () => {
        speakBtn.disabled = true;
        speakBtn.textContent = "Speaking...";
    };

    utterance.onend = () => {
        speakBtn.disabled = false;
        speakBtn.textContent = "Listen";
    };

    utterance.onerror = (event) => {
        console.warn("[Wordbridge SpeechSynthesis error]:", event);
        speakBtn.disabled = false;
        speakBtn.textContent = "Listen";
        setStatusMessage("Unable to play speech for this language on your system.", "error");
    };

    window.speechSynthesis.speak(utterance);
}

// ==========================================================================
// 8. Initialization
// ==========================================================================
function initApp() {
    populateLanguageDropdown(sourceLanguageSelect, DEFAULT_SOURCE_LANG);
    populateLanguageDropdown(targetLanguageSelect, DEFAULT_TARGET_LANG);

    validateLanguagePair();
    updateCharacterCount();
    updateOutputActionButtons();

    sourceLanguageSelect.addEventListener("change", validateLanguagePair);
    targetLanguageSelect.addEventListener("change", validateLanguagePair);
    sourceTextInput.addEventListener("input", updateCharacterCount);
    
    translateBtn.addEventListener("click", handleTranslate);
    copyBtn.addEventListener("click", handleCopy);
    swapBtn.addEventListener("click", handleSwap);
    clearBtn.addEventListener("click", handleClear);
    speakBtn.addEventListener("click", handleListen);
}

document.addEventListener("DOMContentLoaded", initApp);
