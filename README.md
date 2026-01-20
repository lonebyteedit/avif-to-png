# AVIF TO PNG Converter

A secure, privacy-focused, client-side image conversion tool built with modern web technologies.

**Live Demo:** [AVIF TO PNG](https://avif-to-png.org)

![License](https://img.shields.io/badge/license-GPLv3-blue.svg)
![Astro](https://img.shields.io/badge/Astro-5.0-orange.svg)
![SolidJS](https://img.shields.io/badge/SolidJS-1.8-blue.svg)

## 🚀 Overview

**AVIF TO PNG** is a web-based utility that allows users to convert images (AVIF, HEIC, WEBP, etc.) directly in their browser. 

**Key Differentiator:** Unlike traditional online converters, **files are never uploaded to a server**. All processing happens locally on the user's device using Web Workers and WebAssembly (WASM). This ensures 100% data privacy and security.

## ✨ Features

-   **🔒 Privacy First:** Local processing means your images never leave your device.
-   **⚡ High Performance:** Powered by multi-threaded Web Workers and WASM.
-   **🎨 Modern UI:** Built with Solid.js and Vanilla Extract for a responsive, theme-aware (Dark/Light mode) experience.
-   **🌍 Internationalization:** Extensive i18n support with 60+ languages.
-   **📦 Batch Processing:** Convert multiple images simultaneously.
-   **🔧 Customization:** 
    -   Adjust Quality & Size.
    -   Support for Output Formats: JPG, PNG (Lossless), WEBP, AVIF.
    -   Support for Input Formats: AVIF, HEIC, WEBP, PNG, JPG.

## 🛠️ Tech Stack

-   **Framework:** Astro
-   **UI Library:** Solid.js
-   **Styling:** Vanilla Extract (Zero-runtime type-safe CSS)
-   **Image Processing:** 
    -   @jsquash (WASM-based image codecs)
    -   libheif-js (HEIC decoding)
-   **State Management:** Solid.js Stores
-   **Icons:** Unplugin Icons (FontAwesome)

## 💻 Local Development

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/avif-to-png.git
    cd avif-to-png
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

The app should now be running at `http://localhost:4321`.

### Build for Production

To build the project for static deployment:

```bash
npm run build
```

The output will be in the `dist/` directory.

## 📄 License

This project is open source and available under the [GNU GPLv3 License](LICENSE).