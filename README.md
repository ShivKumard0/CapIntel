# Capintel | The Operating System for Modern Financial Analysis

![Capintel Hero](public/grid.svg)

> **"A Bloomberg Terminal experience, accessible in your browser."**

---

## 🚀 Project Overview

**Capintel** is an institutional-grade financial intelligence platform designed to bridge the gap between static data tables and expensive, complex terminals. It provides retail investors and junior analysts with a unified workspace that combines **Real-Time Market Data**, **Professional Valuation Models**, and **Generative AI** into a single, seamless interface.

### The Problem Statement 🎯
In the current landscape, financial analysis is disjointed and inefficient:
1.  **Fragmentation**: Analysts switch endlessly between news sites (CNBC), screener tools (Screener.in), and Excel models.
2.  **Data Overload**: Raw data is abundant, but *insight* is scarce. Users struggle to interpret complex ratios without guidance.
3.  **Static Experience**: Most web platforms offer static tables that don't allow for dynamic scenario modeling (e.g., "What if growth slows to 5%?").

### The Solution 💡
Capintel solves this by building a **Financial Operating System**:
*   **Unified Workflow**: A single tab for News, Analysis, Modeling, and Reporting.
*   **AI-First Intelligence**: Embedded Google Gemini AI acts as a 24/7 "Senior Analyst" to explain every metric.
*   **Interactive Modeling**: Dynamic DCF engines that update intrinsic value in real-time as you drag sliders.

---

## 🏗️ Technical Architecture

This application is built with a focus on **Performance**, **Aesthetics**, and **Scalability**.

### Core Stack
*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router) for server-side rendering and rapid page transitions.
*   **Language**: [TypeScript](https://www.typescriptlang.org/) for type safety across complex financial data structures.
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) + **Framer Motion** for a premium "Glassmorphism" UI with fluid animations.
*   **State Management**: **Zustand** for handling user preferences (Role, Sector) globally without prop drilling.

### AI & Data Layer
*   **Generative AI**: Integrated **Google Gemini Pro (`gemini-1.5-flash`)** via the Vercel AI SDK pattern. It acts as a context-aware chatbot ("Ask Capintel").
*   **Real-Time Data**: Connects to `yahoo-finance2` API for live News Feeds and Sentiment Analysis.
*   **Hybrid Data Model**:
    *   *Live*: News, Sentiment, Chat functionality.
    *   *Simulated*: Financial Statements & Core Metrics (used to ensure stability and demonstrate complex UI interactions without hitting API rate limits during demos).

---

## ⚡ Key Features & Modules

### 1. The "Brain": Financial Analysis Modules
The core of the platform is divided into deep-dive modules, treating the financial statement as a living organism.

*   **📊 Interactive Ratio Engine**:
    *   **Feature**: Visualizes Profitability (ROE, Net Margin), Liquidity (Current Ratio), and Solvency (Debt/Equity) over a 5-year trend.
    *   **Tech Highlight**: Uses `recharts` for responsive sparklines and custom logic to flag metrics as "Improving" (Green) or "Deteriorating" (Red).

*   **💰 Valuation Engine (DCF)**:
    *   **Feature**: A fully interactive Discounted Cash Flow (DCF) model. Users can adjust **WACC** and **Terminal Growth Rate** via sliders.
    *   **Tech Highlight**: Real-time recalculation of "Intrinsic Value per Share" on the client side without server roundtrips, providing an "Excel-like" instant feel. Includes a **Sensitivity Heatmap** (Football Field analysis).

*   **📉 FP&A & Budgeting**:
    *   **Feature**: Tracks "Planned vs Actual" spending across departments.
    *   **Tech Highlight**: Dynamic progress bars that automatically turn red when utilization exceeds 100%.

### 2. The "Pulse": Real-Time Intelligence
*   **🤖 AI Analyst ("Ask Capintel")**:
    *   **Feature**: A chat interface where users can ask questions like *"Why is the ROE dropping?"* or *"Summarize the valuation assumptions."*
    *   **Tech Highlight**: Implements a **Smart Fallback System**. If the user's region blocks the Gemini API, it gracefully downgrades to a simulated response engine to prevent crashes.

*   **📰 Market Pulse (News Feed)**:
    *   **Feature**: A "Bloomberg News Run" style feed.
    *   **Tech Highlight**: Includes a custom **Sentiment Analysis Engine** (TypeScript-based) that scans headlines for keywords ("Surge", "Plunge", "Beat") and auto-tags news as **BULLISH** 🟢 or **BEARISH** 🔴 in real-time.

### 3. The "Output": Professional Reporting
*   **📄 Reporting Center**:
    *   **Feature**: One-click generation of "Equity Research" style PDF reports.
    *   **Tech Highlight**: Uses `html2canvas` and `jspdf` to capture the dashboard state and render a pixel-perfect, branded PDF on the client side.

---

## 🛠️ Installation & Setup

Want to run this locally? Follow these steps:

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/ShivKumard0/CapIntel.git
    cd CapIntel
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env.local` file in the root directory and add your Google Gemini API Key (Free Tier):
    ```bash
    GEMINI_API_KEY=AIzaSy...your_key_here
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Access the Platform**
    Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🔮 Future Roadmap

*   **Live Financial Connection**: Restore the live pipe for Income Statement/Balance Sheet data once the upstream API stabilizes.
*   **Scenario Manager**: Implement "Bull/Bear/Base" case toggle for the Modeling section.
*   **Portfolio Tracker**: Add P&L tracking for user holdings.

---

### 👨‍💻 Author
**D. Shiv Kumar**
*Full-Stack Engineer & Product Designer*

*Built with ❤️ using Next.js, Tailwind, and Google Gemini.*
