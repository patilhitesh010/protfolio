<div align="center">

# `Hitesh` — Interactive 3D & Bioluminescent Portfolio

**A zero-dependency, Canvas 2D & CSS 3D personal portfolio for Patil Hitesh.**  
Built with pure HTML5, CSS3, and Vanilla JavaScript — featuring a scroll-driven 3D project flight, a physically simulated bioluminescent jellyfish, and a data-driven architecture.

[![GitHub](https://img.shields.io/badge/GitHub-patilhitesh010-181717?style=for-the-badge&logo=github)](https://github.com/patilhitesh010)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Patil_Hitesh-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/patil-hitesh-56744a374?utm_source=share_via&utm_content=profile&utm_medium=member_android)
[![Email](https://img.shields.io/badge/Email-hiteshmpatil8%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:hiteshmpatil8@gmail.com)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas 2D](https://img.shields.io/badge/Canvas_2D-Physics_%26_Particles-f08a2c?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-0-success?style=flat-square)

</div>

---

## ✨ Highlights

| Feature | Description |
| :--- | :--- |
| **Multilingual Preloader** | Animated particle preloader cycling through 12 global greetings (`Hello`, `नमस्ते`, `こんにちは`, `你好`, etc.) |
| **Cursor-Melt Wordmark** | Giant `Hitesh` hero wordmark with an iridescent spotlight reveal that tracks your pointer |
| **3D Scroll Flight** | Scroll-driven 3D perspective stage (`#stage`) flying through featured GitHub projects with tilt & HUD counter |
| **Bioluminescent Jellyfish** | Real-time Canvas 2D jellyfish (`#sea`) with asymmetric propulsion, 16 scalloped lappets, 4 ruffled oral arms, 22 physics-chain tentacles, and drifting plankton |
| **Precision Aim Cursor** | Zero-lag primary reticle (`#aim`) with trailing satellites and context-aware hover states |
| **3D Certificate Ring Tank** | Interactive drag-to-rotate 3D ring canvas (`#rings`) with floating credential preview cards |
| **Zero Build Step** | Edit `portfolio-data.js` and refresh — no bundler, framework, or runtime install required |

---

## 🧭 Architecture

```mermaid
flowchart LR
  Data["portfolio-data.js\n(Single Source of Truth)"] --> Engine["app.js\n(Canvas + DOM Engine)"]
  Markup["index.html\n(Semantic Sections & Dialogs)"] --> Engine
  Theme["styles.css\n(3D Stage, Blend Modes & Grid)"] --> Markup
  Engine --> Hero["#world\nWordmark & 3D Starfield"]
  Engine --> Jelly["#sea\nPhysics Jellyfish"]
  Engine --> Cards["#cards\n3D Project Flight & Modals"]
  Engine --> Details["#certificates & #details\nRings, Skills & Education"]
```

---

## 🚀 Featured Projects

| Project | Stack | Highlights | Links |
| :--- | :--- | :--- | :--- |
| **VendorBridge** | `Node.js` · `Express` · `SQLite3` · `HTML5` · `CSS3` | Vendor authentication, product & order CRUD, profile management, and real-time dashboard | [Code ↗](https://github.com/patilhitesh010/VendorBridge_odoo) |
| **Krishi Bazar** | `Express.js` · `SQLite` · `HTML5` · `CSS3` · `JavaScript` | Agricultural e-commerce storefront for seeds, tools, fertilizers, and pesticides | [Code ↗](https://github.com/patilhitesh010/demo_hitesh) |
| **TranslateTool** | `HTML5` · `JavaScript` · `MyMemory API` · `Web Speech API` | Single-file language translator with browser-native text-to-speech playback | [Code ↗](https://github.com/patilhitesh010/codeAlpha_TranslationTool) |
| **Student Portal** | `React` · `TypeScript` · `Vite` | Type-safe modern web application deployed live on Vercel | [Live ↗](https://student-ten-inky.vercel.app) · [Code ↗](https://github.com/patilhitesh010/student) |

<details>
<summary><b>📦 Click to expand Other Repositories (3 more projects)</b></summary>

<br>

| Project | Stack | Summary | Link |
| :--- | :--- | :--- | :--- |
| **FAQ Chatbot Assistant** | `Python` · `Tkinter` · `TF-IDF` | Windows-friendly desktop FAQ chatbot powered by TF-IDF vectorization | [GitHub ↗](https://github.com/patilhitesh010/codeAlpha_FaqChatbot) |
| **Tic-Tac-Toe AI Bot** | `Python` · `Minimax` · `Web UI` | Interactive Tic-Tac-Toe web game with an unbeatable Minimax AI opponent | [GitHub ↗](https://github.com/patilhitesh010/Agents) |
| **Traffic Signal Management** | `C` · `Simulation` · `CLI` | Second-by-second traffic signal and vehicle simulation written in C | [GitHub ↗](https://github.com/patilhitesh010/Traffic_signal-Management-) |

</details>

---

## 🪼 Inside the Jellyfish Simulation

<details>
<summary><b>🔬 Click to explore the Canvas 2D anatomy & physics</b></summary>

<br>

The background `#sea` canvas renders a continuous real-time simulation:

- **Asymmetric Propulsion (`bellWaveform`)**: Rapid power-stroke contraction (`32%` of cycle) followed by a smooth elastic recovery (`68%`), driving forward thrust and fluid drag.
- **Bell Anatomy**: Translucent mesoglea dome, inner subumbrella cavity, 16 scalloped marginal lappets, 4-leaf clover gonads, radial canals, and bioluminescent rhopalia nodes.
- **4 Ruffled Oral Arms**: 22-segment physics chains rendered as translucent undulating ribbons from the central manubrium.
- **22 Marginal Tentacles**: Layered front/back 24-segment chains anchored around the bell rim, reacting to pulse wake with tapered nematocyst beads.

</details>

---

## 🛠️ Tech Stack & Skills

| Category | Skills |
| :--- | :--- |
| **Languages** | `C` · `Python` · `JavaScript` · `TypeScript` · `HTML5` · `CSS3` · `SQL` |
| **Frontend** | `React` · `Vite` · `Web Speech API` · `Tkinter` |
| **Backend & Database** | `Node.js` · `Express.js` · `SQLite3` |
| **AI & Algorithms** | `TF-IDF Vectorization` · `Minimax Algorithm` |

---

## 🎓 Education

| Degree | Institution | Details |
| :--- | :--- | :--- |
| **B.E. (Bachelor of Engineering)** | S.P.B Patel Engineering College | — |
| **HSC** | Annanya Vidyalaya | `83%` |

---

## ⚡ Quick Start & Customization

<details>
<summary><b>🖥️ Click to view local setup & customization guide</b></summary>

<br>

### 1. Run Locally
Open `index.html` directly in your browser, or serve the folder with any static server:

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

### 2. Customize Content
All personal details, links, projects, skills, certificates, and education live in **`portfolio-data.js`**:

```text
protfolio/
├── index.html          # Semantic layout, sections, and native <dialog> modals
├── styles.css          # Theme variables, 3D stage, blend-mode nav, responsive grid
├── app.js              # Preloader, cursor, 3D flight, jellyfish physics, ring tank
├── portfolio-data.js   # Your personal data, projects, skills, education & contact
└── README.md           # Project documentation
```

</details>

---

## 📬 Contact

- **Email**: [hiteshmpatil8@gmail.com](mailto:hiteshmpatil8@gmail.com)
- **Phone**: [`7984787190`](tel:7984787190)
- **GitHub**: [github.com/patilhitesh010](https://github.com/patilhitesh010)
- **LinkedIn**: [Patil Hitesh](https://www.linkedin.com/in/patil-hitesh-56744a374?utm_source=share_via&utm_content=profile&utm_medium=member_android)
