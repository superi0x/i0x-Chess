# -i0x Chess Engine ♟️

A tournament-ready UCI Chess Engine written from scratch in **C++** featuring 120-square mailbox board representation, 64-bit bitboards, alpha-beta minimax search with iterative deepening and quiescence, move ordering heuristics (MVV-LVA, Killer Moves, History), and PolyGlot opening book support.

[![C++11](https://img.shields.io/badge/C%2B%2B-11-blue.svg)](https://en.wikipedia.org/wiki/C%2B%2B11)
[![Protocol](https://img.shields.io/badge/Protocol-UCI%20%7C%20XBoard-green.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> 🌐 **Interactive Documentation**: Check out [`i0x-chess/ReadMe/i0xReadMe.html`](i0x-chess/ReadMe/i0xReadMe.html) for the live UCI terminal simulator, chessboard FEN visualizer, and engine registration guide!

---

## ⚡ Quick Start

### Build with `g++`
```bash
cd i0x-chess
g++ -O2 -Wall -std=c++11 *.cpp -o i0x.exe
```

### Run in Interactive Console Mode
```bash
./i0x.exe
```
Type `i0x` to enter console mode, `print` to see the board, or connect `i0x.exe` directly to any UCI GUI (Arena, Cutechess, Banksia).

---

## 🏆 Rating Lists & Registration
`-i0x` is designed for competitive engine rating lists (CCRL, CEGT) and can be deployed directly to **Lichess** as an official 24/7 playing Bot using the Lichess Bot API. See the [Registration Guide](i0x-chess/ReadMe/i0xReadMe.html#registration) for complete instructions.
