# PRD — Wordbridge: Language Translation Tool

**Internship:** CodeAlpha — Artificial Intelligence Internship
**Task:** Task 1 — Language Translation Tool
**Repository name (required by CodeAlpha):** `CodeAlpha_Wordbridge`
**Document version:** 2.0
**Status:** Ready for implementation

---

## 1. Project Overview

Wordbridge is a responsive web application that lets users enter text, choose a source language and a target language, request a translation through an external translation API, and view the translated result.

The application is a beginner-friendly internship project. The implementation must be understandable, maintainable, and easy to demonstrate and explain in a video.

## 2. Internship Task Requirements (from CodeAlpha)

The official Task 1 asks for:

1. Create a user interface where the user can enter text and select source and target languages.
2. Use a translation API (for example Google Translate API or Microsoft Translator) to process the input.
3. Send the text to the API and get the translated response.
4. Display the translated text clearly on the screen.
5. Optional: add a copy button or text-to-speech feature for better usability.

This PRD covers all of the above and adds quality requirements (error handling, accessibility, responsiveness).

## 3. Objectives

- Let users enter text to translate.
- Let users choose the source and target languages.
- Send the text and language pair to a translation service.
- Display the translated text clearly.
- Provide useful loading, empty-input, and error states.
- Make the interface usable on desktop and mobile.
- Include a copy button for the translated result.
- Help the intern understand every part well enough to explain it to a mentor and in a video.

## 4. Target Users

People who need quick translations of words, sentences, or short paragraphs.

## 5. Scope

### 5.1 Must-have features

1. **Source text input**
   - A clearly labelled text area.
   - Placeholder text explaining what to enter.
   - Character count.
   - Prevent submission when the input is empty or only whitespace.

2. **Language selection**
   - Separate source-language and target-language selectors.
   - Include a useful initial set of commonly used languages (e.g. English, Hindi, Spanish, French, German, Arabic, Chinese, Japanese).
   - Include an automatic source-language option only if the selected API supports it reliably.
   - Prevent selecting the same language for both sides, or show a clear message.

3. **Translate action**
   - A clearly visible Translate button.
   - Send the entered text, source language, and target language to the translation API.
   - Disable the button while a request is in progress to avoid duplicate requests.
   - Show a loading indicator or status message.

4. **Translation result**
   - Display the translated text in a separate result panel.
   - Preserve readable line breaks where practical.
   - Show a helpful empty state before the first translation.

5. **Copy result**
   - Add a Copy button using the browser Clipboard API.
   - Show a short success or failure message.
   - Handle browsers where clipboard access is unavailable.

6. **Error handling**
   - Handle empty input, network failure, API errors, rate limits, invalid responses, and unsupported language pairs.
   - Show simple, user-friendly messages.
   - Do not display raw stack traces or expose implementation details.

### 5.2 Optional features (only after must-have features work)

- Swap source and target languages.
- Text-to-speech for the translated result using the browser SpeechSynthesis API, where supported.
- Clear input and result.
- A small recent-translation history stored locally, only if time permits.

Do not let optional features delay completion of the required task.

### 5.3 Out of scope

- User accounts or login.
- A database or custom backend (unless a real technical limitation requires it and the intern approves).
- Translating files, documents, or images.
- Production-scale usage guarantees.

## 6. Recommended Technology

- **HTML5** for page structure.
- **CSS3** for styling and responsive layout.
- **Vanilla JavaScript** for application logic and API requests.
- **MyMemory Translation API** as the initial API option, subject to checking its current documentation, usage limits, supported language codes, and browser CORS behaviour before implementation.
- **Git** and **GitHub** for version control and submission.

Why MyMemory: it is free and needs no private key, so no secret has to be placed in frontend code. Google Translate and Microsoft Translator are valid alternatives, but they require private API keys, which must never be placed in browser JavaScript; using them would require a small backend proxy.

Keep the project simple. Do not add React, a database, or a backend unless a real technical limitation requires it or the intern explicitly approves the change.

## 7. Translation API Requirements

The initial API candidate is MyMemory:

`https://api.mymemory.translated.net/get`

The expected request uses query parameters such as:
- `q`: text to translate
- `langpair`: source and target language codes separated by `|`

Implementation requirements:

1. Verify the current official API documentation and limits before coding.
2. URL-encode all user-entered text and query parameters. Do not concatenate unescaped user input into a URL.
3. Check the HTTP response and the API's own response/status fields; a successful HTTP status does not always mean a successful translation.
4. Validate that the returned translated text exists before displaying it.
5. Handle rate limits and service unavailability gracefully.
6. Do not claim the service is unlimited, guaranteed, or suitable for production.
7. If direct browser requests are blocked by CORS or the API requires credentials, do not place secret API keys in frontend JavaScript. Explain the limitation and propose a small backend proxy or another suitable API before changing the architecture.
8. Keep API-specific code in one function/module so the provider can be replaced later.
9. Never use fake translations or hardcoded responses.

## 8. User Interface Requirements

Create a clean, modern, accessible interface.

Suggested layout:

- Header with the app name "Wordbridge" and a short subtitle.
- Main translation card.
- Source language selector and target language selector in one row on desktop.
- Swap button between selectors if implemented.
- Input text area.
- Translate button.
- Separate translated-output panel.
- Copy button beside or below the output.
- Small footer crediting the translation service and noting that entered text is sent to it.

Design guidance:
- Use a restrained colour palette and clear contrast.
- Use consistent spacing, rounded panels, and readable typography.
- Make buttons visually distinct and provide hover, focus, disabled, and loading states.
- On narrow screens, stack controls vertically.
- Do not use decorative animations that interfere with usability.
- Use semantic HTML and visible labels; do not rely on placeholders alone.

## 9. User Flow

1. User opens Wordbridge.
2. User enters text in the input area.
3. User selects the source language.
4. User selects the target language.
5. User presses Translate.
6. The application validates the input.
7. The application displays a loading state.
8. The application sends the request to the translation API.
9. The application validates the response.
10. The translated text appears in the result panel.
11. User can copy the translated text.

## 10. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | User can enter text | Must |
| FR-02 | User can select source language | Must |
| FR-03 | User can select target language | Must |
| FR-04 | App sends a translation request | Must |
| FR-05 | App displays translated text | Must |
| FR-06 | App shows loading feedback | Must |
| FR-07 | App validates empty input | Must |
| FR-08 | App handles API/network errors | Must |
| FR-09 | User can copy translated text | Must |
| FR-10 | User can swap languages | Optional |
| FR-11 | User can listen to translation | Optional |
| FR-12 | User can clear the text | Optional |

## 11. Non-Functional Requirements

- **Usability:** The main translation flow should be easy to understand without instructions.
- **Responsiveness:** The page should work on common desktop, tablet, and mobile screen sizes.
- **Accessibility:** Use labels, keyboard-accessible controls, visible focus states, and suitable colour contrast.
- **Reliability:** Handle unexpected API responses without crashing the interface.
- **Maintainability:** Keep HTML, CSS, and JavaScript separated and use clear function names.
- **Privacy:** Do not store or log user-entered text unnecessarily. Explain that text is sent to the selected translation provider.
- **Security:** Do not put private API keys or secrets in frontend code.

## 12. Project Structure

```text
CodeAlpha_Wordbridge/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── (optional local icons or images)
├── README.md
└── PRD.md
```

Keep the structure this simple unless implementation needs justify another folder or file.

## 13. Implementation Plan

Build and verify the project in small stages. Each stage ends with a checkpoint where the intern confirms before the next stage begins.

### Stage 1 — Project setup
- Create the folders and starter files.
- Add semantic HTML structure.
- Confirm the page opens locally with no console errors.

### Stage 2 — Interface
- Style the layout and controls.
- Add responsive behaviour.
- Check keyboard focus and labels.

### Stage 3 — Language controls
- Add language options and their API language codes.
- Verify that selected values map correctly to the API.
- Prevent identical source and target languages.

### Stage 4 — API integration
- Check the provider documentation and browser compatibility; test a real response.
- Implement one translation request function.
- Parse and validate the response.
- Add loading and error states.

### Stage 5 — Copy and optional improvements
- Implement copy-to-clipboard.
- Add swap, clear and speech features only after the required flow works.

### Stage 6 — Testing and documentation
- Run the test cases in section 15.
- Fix issues.
- Complete README instructions and add screenshots.

### Stage 7 — GitHub and submission
- Create the GitHub repository named `CodeAlpha_Wordbridge` and push the source code.
- Record and post the video explanation (see section 17).
- Submit via the form shared in the WhatsApp group.

## 14. Acceptance Criteria

The project is ready for submission when:

- [ ] The application opens locally without console errors.
- [ ] User can enter text.
- [ ] Source and target languages can be selected.
- [ ] Translate triggers a real API request.
- [ ] A valid translation is displayed in the output panel.
- [ ] Empty input is rejected with a clear message.
- [ ] Loading feedback is visible during the request.
- [ ] Network/API failures show a helpful message.
- [ ] Copy button copies the translated result, with feedback.
- [ ] Layout works on desktop and mobile.
- [ ] No secret API key is exposed in frontend files.
- [ ] README explains setup, use, API choice, and known limitations.
- [ ] Repository is named `CodeAlpha_Wordbridge` and contains the complete source code.

## 15. Test Cases

| Test ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Submit empty input | Translation is not sent; show validation message |
| TC-02 | Enter a short sentence and translate | Correct API response is displayed |
| TC-03 | Enter text with punctuation | Request is encoded and response is handled |
| TC-04 | Select another language pair | Selected language codes are sent |
| TC-05 | Disconnect network and translate | Friendly network error is shown |
| TC-06 | API returns an error or rate limit | Friendly service error is shown |
| TC-07 | Click Copy after translation | Output is copied and confirmation appears |
| TC-08 | Use the page on a narrow screen | Controls remain readable and usable |
| TC-09 | Click Translate repeatedly | Duplicate requests are prevented while loading |
| TC-10 | API returns an empty/malformed result | App shows an error instead of a blank or broken result |
| TC-11 | Same language selected on both sides | Clear message shown (or selection prevented) |
| TC-12 | Whitespace-only input | Treated as empty; validation message shown |

## 16. README Requirements

The README should include:
- Project title and short description.
- Features.
- Technologies used.
- Folder structure.
- How to run the project locally.
- Translation API used and relevant usage limitations.
- Screenshots, if available.
- Known limitations.

## 17. Internship Submission Checklist (CodeAlpha)

CodeAlpha requires interns to:

1. Share internship status on LinkedIn, tagging @CodeAlpha.
2. Complete the assigned projects within the mentioned time frame.
3. Upload the complete source code to GitHub in a repository named `CodeAlpha_ProjectName` (ours: `CodeAlpha_Wordbridge`).
4. Post a video explanation of the project on LinkedIn with the GitHub repo link.
5. Submit the completed task through the Submission Form shared in the WhatsApp group.
6. Complete a minimum of 2 or 3 tasks in total. Submitting only one task is considered incomplete and no certificate is issued.

Video explanation outline (2–4 minutes):
- What Wordbridge does and who it is for.
- Quick live demo: translate a sentence, show an error state, copy the result.
- How the code is organised (HTML / CSS / JS).
- How the API request and response work.
- Known limitations and what could be improved.

## 18. Guidance for the AI Coding Assistant / Mentor

The AI assistant must:

1. Read this PRD fully before changing files.
2. Inspect the existing project before creating or overwriting files.
3. Explain the proposed implementation in beginner-friendly language.
4. Work one stage at a time and avoid generating the whole project blindly.
5. Tell the intern which files it will create or edit and why.
6. Prefer simple, readable vanilla JavaScript.
7. Never invent API behaviour; verify documentation and test the actual response.
8. Never expose API secrets in client-side code.
9. Run or describe practical tests after each stage.
10. Stop at checkpoints and wait for the intern's approval before moving to the next stage.
11. Do not claim a feature works until it has been tested.
12. Explain mistakes (why they happened and how to fix them) rather than only giving corrected code.
13. Keep the final implementation aligned with the CodeAlpha Task 1 requirements.

---

**End of PRD**
