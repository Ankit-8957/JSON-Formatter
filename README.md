# JSON Formatter — Free Online Tool

A clean, modern, and professional single-page web application to format, validate, and minify JSON data instantly.

This project has been refactored into a scalable, industry-standard modular frontend architecture.

## Folder Structure

```text
JSON Formater/
├── index.html            # Main HTML document (clean layout, no inline CSS or JS)
├── package.json          # Package description and dev script configuration
├── README.md             # Project documentation and guide
├── css/                  # Application Stylesheets
│   ├── main.css          # Master stylesheet entry point (combines all modules)
│   ├── variables.css     # Global variables (:root) and standard reset rules
│   ├── base.css          # Base rules (body, main layout wrappers, hero elements)
│   └── components/       # Standalone reusable UI component stylings
│       ├── header.css    # Header logo and badges
│       ├── footer.css    # Footer copyright and links
│       ├── toolbar.css   # Main action menu bar and indent dropdown select
│       ├── button.css    # Button variants (primary, ghost, icons)
│       ├── editor.css    # Editor panels, headers, textareas
│       ├── status.css    # Input/Output validation status trackers
│       ├── stats.css     # JSON metrics status panel
│       └── toast.css     # Copy/Download popup notifications
└── js/                   # Application Scripts
    ├── main.js           # Main application logic & event bindings (ES6 module)
    └── utils/            # Utility and helper functions
        └── json.js       # JSON parsing, depth calculation, and metrics counting
```

## Features

- **Format JSON**: Clean, readable JSON structure based on selected indent size.
- **Minify JSON**: Compact raw JSON string representation.
- **Auto Validation**: Real-time validation syntax check with error highlight indicators.
- **Detailed Metrics Panel**: View total key count, nesting depth, payload size, and lines.
- **Convenient Actions**: Single-click "Paste", "Copy", "Download", and "Clear".
- **Keyboard Shortcut**: Press `Ctrl + Enter` (or `Cmd + Enter`) to instantly format.

## Running Locally

Because the JavaScript uses modern **ES6 modules** (`type="module"`), opening `index.html` directly as a local file (via `file://` protocol) will trigger browser CORS restrictions. You must run it using a local HTTP server.

To run the application:

1. Ensure you have **Node.js** installed.
2. Run the developer script:
   ```bash
   npm run dev
   ```
This will automatically launch a zero-setup local dev server and open the web browser to:
`http://localhost:8080/`
