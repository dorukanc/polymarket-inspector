# Polymarket User Inspector 🕵️‍♂️

A clean, modern web dashboard to inspect the trading activity and portfolio of any [Polymarket](https://polymarket.com) user. Built with **Next.js**, **Tailwind CSS**, and the **Polymarket Data & CLOB APIs**.

![Polymarket Inspector Screenshot](https://github.com/dorukanc/polymarket-inspector/blob/main/polymarket-inspector.jpeg?raw=true)

## ✨ Features

- **🔍 Wallet Inspection:** View positions and history for any Polygon wallet address.
- **💰 Live Portfolio Value:** Real-time calculation of current holdings based on live CLOB market prices.
- **📊 Profit/Loss Analysis:** See your average entry price vs. current market price with P/L percentages.
- **📜 Transaction History:** Full paginated history of trades, redemptions, and transfers.
- **🤖 AI-Ready Exports:** One-click "Copy for AI" to paste data directly into ChatGPT/Claude for analysis.
- **Tb CSV Export:** Download your data for spreadsheet analysis.

## 🛠 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Data:** 
  - [Polymarket Data API](https://docs.polymarket.com/) (Positions & History)
  - [Polymarket CLOB API](https://docs.polymarket.com/) (Live Pricing)
- **Language:** TypeScript

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dorukanc/polymarket-inspector.git
   cd polymarket-inspector
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

1. **Enter Address:** Paste a Polygon wallet address (starts with `0x...`) into the search bar.
2. **Inspect:** Click the "Inspect" button.
3. **Analyze:**
   - **Summary Cards:** Top-level view of value, volume, and activity.
   - **Positions Table:** See what the user is currently holding and their P/L.
   - **History Table:** Review past trades.
4. **Export:** Use the "Copy for AI" or "Export CSV" buttons to take your data elsewhere.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built by [dorukanc](https://github.com/dorukanc)**