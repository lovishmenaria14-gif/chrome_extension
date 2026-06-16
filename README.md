# 🧠 AI Article Summarizer Chrome Extension

An AI-powered Chrome Extension that extracts article content from any webpage and generates concise summaries using Google's Gemini AI.

## ✨ Features

- 📄 Extracts text from web articles automatically
- 🤖 Generates AI-powered summaries using Gemini
- 📝 Multiple summary formats:
  - Brief Summary
  - Detailed Summary
  - Bullet Points
- 📋 One-click copy to clipboard
- 🔐 Secure API key storage using Chrome Storage API
- ⚡ Fast and lightweight Chrome Extension

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)
- Chrome Extension Manifest V3
- Gemini API
- Chrome Storage API
- Chrome Tabs API

---

## 📂 Project Structure

```text
AI-Summarizer/
│
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── style.css
├── options.html
├── options.css
├── options.js
├── icon.png
└── README.md
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/AI-Summarizer.git
```

### 2. Open Chrome Extensions

Navigate to:

```text
chrome://extensions
```

### 3. Enable Developer Mode

Turn on **Developer Mode** from the top-right corner.

### 4. Load the Extension

Click:

```text
Load Unpacked
```

Select the project folder.

---

## 🔑 Getting Gemini API Key

1. Visit Google AI Studio.
2. Generate a Gemini API Key.
3. Open Extension Settings.
4. Paste your API Key.
5. Click Save.

---

## 📖 How to Use

1. Open any article webpage.
2. Click the extension icon.
3. Select summary type:
   - Brief
   - Detailed
   - Bullet Points
4. Click **Summarize**.
5. Wait for AI-generated summary.
6. Use **Copy** button to copy the result.

---

## ⚙️ Permissions Used

| Permission | Purpose |
|------------|---------|
| activeTab | Access current webpage |
| scripting | Execute content scripts |
| storage | Save API key |
| host_permissions | Access webpages and Gemini API |

---

## 🔮 Future Improvements

- Dark Mode
- Export Summary as PDF
- Read Aloud Feature
- Multi-language Support
- Save Summary History
- Custom Prompt Templates
- Support for Multiple AI Models

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub.

---

## 👨‍💻 Author

**Lovish Menaria**

- GitHub: https://github.com/lovishmenaria14-gif

---

## 📄 License

This project is licensed under the MIT License.
