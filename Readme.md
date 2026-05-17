# 🪙 crypto-cli

A blazing-fast command-line tool to track live cryptocurrency prices, top coins by market cap, and historical price charts — right in your terminal.

Built with **Node.js**, powered by the free **CoinGecko API**. Supports 10,000+ coins.

---

## ✨ Features

- 💰 **Live Price** — Get real-time price, 24h change & market cap for any coin
- 🏆 **Top N Coins** — View top coins ranked by market cap in a clean table
- 📈 **Price History Chart** — ASCII chart of price over last N days, rendered in terminal
- 🌐 **10,000+ Coins** — Dynamic coin list, not just the top 5

---

## 📸 Preview

```
$ crypto price BTC

🪙  BTC / USD

Price:      $67,842.00
24h Change: +2.45%
Market Cap: $1336.24B
```

```
$ crypto top 5

┌──────┬───────────┬────────┬─────────────┬────────────┬────────────┐
│ Rank │ Name      │ Symbol │ Price (USD) │ 24h Change │ Market Cap │
├──────┼───────────┼────────┼─────────────┼────────────┼────────────┤
│ 1    │ Bitcoin   │ BTC    │ $67,842.00  │ +2.45%     │ 1336.24B   │
│ 2    │ Ethereum  │ ETH    │ $3,521.10   │ +1.20%     │ 423.11B    │
│ 3    │ Solana    │ SOL    │ $178.34     │ -0.80%     │ 83.42B     │
└──────┴───────────┴────────┴─────────────┴────────────┴────────────┘
```

```
$ crypto history ETH 7

📈 ETH price chart — last 7 days

 3521.10 ┤   ╭╮
 3489.23 ┤  ╭╯╰╮
 3401.55 ┤ ╭╯  ╰─╮
 3312.44 ┤╭╯     ╰╮
 3201.87 ┼╯       ╰

High: $3521.10
Low:  $3201.87
```

---

## 🚀 Run it on your machine

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or above
- npm (comes with Node.js)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/crypto-cli.git
cd crypto-cli
```

**2. Install dependencies**
```bash
npm install
```

**3. Link it globally so you can use the `crypto` command anywhere**
```bash
npm link
```

> ⚠️ On Windows, you may need to run the terminal as **Administrator** for `npm link` to work.

---

## 📖 Usage

```bash
# Get live price of any coin
crypto price BTC
crypto price ETH
crypto price SHIB

# View top N coins by market cap
crypto top 10
crypto top 20

# View price chart for last N days
crypto history BTC 7
crypto history SOL 30
crypto history ETH 14
```

### Supported Coins
Any coin listed on CoinGecko — that's **10,000+** coins. Just use the ticker symbol.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Node.js | Runtime |
| axios | HTTP requests to CoinGecko API |
| chalk | Terminal colors |
| cli-table3 | Table formatting |
| asciichart | ASCII price charts |
| CoinGecko API | Free crypto data, no API key needed |

---

## 📁 Project Structure

```
crypto-cli/
├── commands/
│   ├── price.js       # Live price command
│   ├── top.js         # Top N coins command
│   └── history.js     # Price history chart command
├── utils/
│   ├── api.js         # All CoinGecko API calls
│   └── format.js      # Formatting helpers (price, market cap, % change)
├── index.js           # CLI entry point & command router
└── package.json
```

---

## 🙌 Contributing

Pull requests are welcome! Feel free to open an issue for bugs or feature requests.

---

## 📄 License

MIT — free to use and modify.