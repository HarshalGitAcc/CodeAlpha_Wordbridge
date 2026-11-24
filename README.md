# Wordbridge — Language Translation Tool

Wordbridge is a lightweight, responsive, accessible client-side web application that lets users translate text across multiple languages with real-time translation powered by the public MyMemory API.

Developed as **Task 1** for the **CodeAlpha Artificial Intelligence Internship**.

---

## Features

- **Text Translation:** Translate words, sentences, and short paragraphs between 10 supported languages (English, Hindi, Spanish, French, German, Arabic, Chinese Simplified, Japanese, Portuguese, and Russian).
- **Live Character Counter:** Displays character count with a strict 500-character counter limit matching the API's constraints.
- **Smart Validation:** Prevents empty/whitespace-only submissions and stops duplicate source/target language selections with clear feedback.
- **Responsive & Accessible Design:** Clean two-column desktop layout that stacks cleanly onto mobile screens (`<= 768px`). Full keyboard navigation with visible focus rings (`:focus-visible`) and WCAG-compliant color contrast.
- **Copy to Clipboard:** One-click copy with modern Clipboard API and an automatic legacy fallback for local `file://` contexts.
- **Language Swap:** Instant language swapping that moves any existing translation into the input box for convenient reverse translation.
- **Text-to-Speech (Listen):** Integrated browser SpeechSynthesis API with BCP-47 speech tags (e.g., `hi-IN`, `es-ES`, `zh-CN`).
- **Clear All:** Reset input, output, counters, and status with one click.

---

## Technologies Used

- **HTML5:** Semantic document structure (`<header>`, `<main>`, `<section>`, `<footer>`, `<label>`, `<textarea>`).
- **CSS3:** CSS Custom Properties (`:root`), Flexbox, CSS Grid, media queries, and accessible focus states.
- **Vanilla JavaScript (ES6+):** Async/await `fetch`, DOM manipulation, browser Clipboard API, and Web Speech API. No frameworks, no external libraries.
- **Translation Provider:** [MyMemory Translation API](https://mymemory.translated.net/).

---

## Folder Structure

```text
CodeAlpha_Wordbridge/
│
├── index.html          # Semantic HTML page structure
├── css/
│   └── style.css       # Layout, theme variables, and responsive styling
├── js/
│   └── script.js       # App logic, validation, and MyMemory API integration
├── assets/             # Project screenshots and icons
├── README.md           # Project documentation and guide
└── PRD.md              # Requirements and specification document
```

---

## How to Run the Project Locally

No build tools, Node.js packages, or backend servers are required!

### Option 1: Direct File Opening
1. Download or clone this repository.
2. Double-click **`index.html`** to open it directly in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari).

### Option 2: Local Web Server (Optional)
If you prefer running through a local development server:
```bash
# Using Python 3
python -m http.server 8000

# Using VS Code Live Server
# Right click index.html and select "Open with Live Server"
```
Then visit `http://localhost:8000` in your browser.

---

## Translation API & Usage Limitations

Wordbridge connects to the free public endpoint of the **MyMemory Translation API**:
`https://api.mymemory.translated.net/get`

Please note the following technical and operational limits:
1. **500-Character Query Limit:** MyMemory limits free queries to a maximum of **500 characters** per request. The Wordbridge interface strictly limits input text to 500 characters to prevent rejected requests.
2. **Daily Free Usage Limits:** MyMemory is a free public collaborative translation memory service intended for casual and educational use. It is subject to daily IP rate limits and is not intended for high-volume enterprise production.
3. **Data Privacy Notice:** All text submitted through Wordbridge is transmitted over HTTPS to MyMemory's servers to retrieve the translation. Do not submit sensitive passwords or private personal data.
4. **No Hidden Secrets:** Wordbridge uses the open keyless tier of MyMemory. No private API keys or credentials are stored or exposed in the frontend source code.

---

## Known Limitations

- **Browser-Dependent Text-to-Speech:** The "Listen" feature relies on the voices installed on your device and browser. If your operating system lacks a voice package for a particular language (e.g. Hindi or Arabic), speech playback may not sound or will show an informational note.
- **Clipboard Permissions:** The "Copy" button uses `navigator.clipboard.writeText` with an automatic fallback (`document.execCommand`). In strict enterprise browser environments, clipboard writing may require explicit user permission.
- **Offline Mode:** As a web client communicating with an external cloud API, an active internet connection is required for translations. If offline, the app displays a clear connection error.

---

## Screenshots

*(Place your demonstration screenshots in the `assets/` folder)*

| Desktop View | Mobile View |
| :---: | :---: |
| ![Desktop View](assets/screenshot-desktop.png) | ![Mobile View](assets/screenshot-mobile.png) |

---

## Author

Developed for **CodeAlpha** — Task 1: Language Translation Tool (Repository: `CodeAlpha_Wordbridge`).

