# 🖼️ ImgBridge — Embed Link Builder

[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)](https://embed-link-builder.vercel.app)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-FF4154?style=flat-square&logo=react)](https://tanstack.com/start)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind--v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com)

**ImgBridge** is a modern, high-performance image uploader and link generator designed to instantly convert your local images into various web-ready shareable formats. Built with a premium, responsive glassmorphism UI, ImgBridge makes uploading, hosting, and embedding images a frictionless experience.

🔗 **Live Demo:** [https://embed-link-builder.vercel.app](https://embed-link-builder.vercel.app)

---

## ✨ Features

* **Drag & Drop Upload:** Seamless file-handling interface allowing users to drop images or click to select files (supports PNG, JPG, GIF, WEBP up to 24MB).
* **Multi-Format Link Generation:** Generate everything you need for sharing in one click:
  * **Direct URL:** Raw image path for clean sharing.
  * **HTML Image Tag:** Ready to paste into websites and custom pages (`<img>`).
  * **Markdown Syntax:** Drop-in syntax for GitHub READMEs, Notion, or dev blogs.
  * **BBCode:** Perfect for web forums.
* **Instant Clipboard Copy:** Click-to-copy functionality for all link formats with live visual success feedback.
* **Real-time Image Preview:** Inspect your uploaded image metadata (dimensions, size, title) and see a preview immediately after upload.
* **Premium Aesthetics:** Visual design featuring modern typography (Inter), glassmorphism, responsive grid patterns, and micro-animations.
* **Server-Side Rendered (SSR):** Powered by TanStack Start and Nitro for blazing-fast initial load times and optimized client delivery.

---

## 🛠️ Built With

* **Core Framework:** [React 19](https://react.dev/) & [TanStack Start](https://tanstack.com/start) (utilizing Vinxi & Nitro)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with custom animations and variables
* **API Integration:** [ImgBB API](https://api.imgbb.com/) for reliable, free, and secure cloud image hosting

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** v20 or later
* **npm** or **pnpm** package manager
* An **ImgBB API Key** (Get a free key by registering at [ImgBB](https://imgbb.com/))

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/joo156/embed-link-builder.git
   cd embed-link-builder
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your ImgBB API key:
   ```env
   IMGBB_API_KEY=your_imgbb_api_key_here
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 📦 Production & Deployment

### Build Locally
To compile the production bundle (generates assets and Nitro SSR handlers inside the `.output` directory):
```bash
npm run build
```

### Deploy to Vercel
ImgBridge is pre-configured for seamless, zero-configuration deployments on Vercel:

1. **Link Project to Vercel:**
   ```bash
   npx vercel link
   ```
2. **Add Your API Key on Vercel:**
   ```bash
   npx vercel env add IMGBB_API_KEY production --value your_api_key --yes
   ```
3. **Deploy:**
   ```bash
   npx vercel deploy --prod
   ```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
