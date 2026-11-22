# ♟ i0x Chess Engine

<p align="center">
  <strong>A High-Performance C++ UCI Chess Engine</strong>
</p>

<p align="center">
  A tournament-oriented chess engine built from scratch in C++11, combining efficient board representation, advanced search algorithms, and opening-book support.
</p>

<p align="center">
  ![C++11](https://img.shields.io/badge/C%2B%2B-11-blue.svg)
  ![UCI](https://img.shields.io/badge/Protocol-UCI-green.svg)
  ![License](https://img.shields.io/badge/License-MIT-yellow.svg)
  ![Version](https://img.shields.io/badge/Version-1.0.0-blueviolet.svg)
</p>

<p align="center">
  <a href="https://github.com/superi0x/i0x-Chess/releases/latest">Download Latest Release</a> •
  <a href="https://github.com/superi0x/i0x-Chess/releases">All Releases</a> •
  <a href="https://github.com/superi0x/i0x-Chess/issues">Report an Issue</a>
</p>

---

## 📌 Overview

**i0x Chess Engine** is a tournament-oriented chess engine written from scratch in C++.

It combines a 120-square mailbox board representation with 64-bit bitboards to support efficient move generation and position evaluation.

The engine implements alpha-beta minimax search, iterative deepening, quiescence search, and several move-ordering heuristics to improve search efficiency.

It also supports PolyGlot opening books and the Universal Chess Interface (UCI) protocol, allowing integration with compatible chess GUI applications.

## ✨ Key Features

- **Hybrid Board Representation:** 120-square mailbox board and 64-bit bitboards.
- **Search Algorithm:** Alpha-Beta Minimax with iterative deepening.
- **Quiescence Search:** Extends tactical searches to reduce the horizon effect.
- **Move Ordering:** MVV-LVA, Killer Moves, and History Heuristic.
- **Opening Book:** PolyGlot opening-book support.
- **UCI Protocol:** Compatible with UCI-based chess interfaces.
- **Interactive Console:** Command-based engine interaction and board visualization.
- **Performance Tools:** Built-in perft and position-evaluation functionality.

## 🚀 Download & Installation

### Latest Release — v1.0.0

Get the precompiled Windows executable and its accompanying opening-book data file.

| File | Description |
|---|---|
| [i0x.exe](https://github.com/superi0x/i0x-Chess/releases/latest/download/i0x.exe) | Compiled chess engine |
| [performance.bin](https://github.com/superi0x/i0x-Chess/releases/latest/download/performance.bin) | PolyGlot opening-book data |

**Installation Steps**

1. Download both files using the links above.
2. Create a folder named `i0x-Chess`.
3. Place `i0x.exe` and `performance.bin` together in that folder.
4. Open the folder in File Explorer.
5. Open a terminal in that folder.
6. Run the engine:

```powershell
.\i0x.exe
```

**Important:** Keep `performance.bin` in the same directory as the executable so the engine can access its opening-book data.

[View Release Notes & All Downloads](https://github.com/superi0x/i0x-Chess/releases/latest)

## ♟ Running the Engine

### Interactive Console Mode

Launch the executable:

```bash
./i0x.exe
```

Useful console commands:

| Command | Purpose |
|---|---|
| `i0x` | Enter console mode |
| `print` | Display the chessboard |
| `quit` | Exit the engine |

### UCI GUI Integration

i0x supports the Universal Chess Interface (UCI) protocol.

You can connect the engine to compatible chess GUI applications, including:

- Arena Chess GUI
- Cute Chess
- Banksia GUI

General setup:

1. Open your preferred chess GUI.
2. Navigate to the engine management section.
3. Select Add Engine.
4. Browse and select `i0x.exe`.
5. Complete the configuration.
6. Start a game against i0x.

## 🛠️ Build From Source

### Requirements

- C++11-compatible compiler
- GCC / MinGW-w64
- Windows or a compatible C++ development environment

### Compilation

Clone the repository:

```bash
git clone https://github.com/superi0x/i0x-Chess.git
```

Navigate to the source directory:

```bash
cd i0x-Chess/i0x-chess
```

Compile using GCC:

```bash
g++ -O2 -Wall -std=c++11 *.cpp -o i0x.exe
```

Run:

```bash
./i0x.exe
```

On Windows, you can also use the included `build.bat` script.

## 🧠 Engine Architecture & Algorithms

| Component | Implementation |
|---|---|
| Board Representation | 120-square Mailbox + 64-bit Bitboards |
| Search | Alpha-Beta Minimax |
| Search Optimization | Iterative Deepening |
| Tactical Search | Quiescence Search |
| Move Ordering | MVV-LVA |
| Search Heuristics | Killer Moves & History Heuristic |
| Opening Book | PolyGlot |
| Communication | UCI Protocol |

These techniques help the engine search positions efficiently and prioritize promising candidate moves.

## 📚 Interactive Documentation

Explore the project's interactive documentation and visual tools:

**[Open i0x Interactive Documentation](i0x-chess/ReadMe/i0xReadMe.html)**

The documentation includes the project's UI resources, chessboard visualization, UCI terminal simulator, and technical information.

## 📂 Project Structure

```text
i0x-Chess/
│
├── README.md
├── LICENSE
├── .gitignore
│
└── i0x-chess/
    ├── ReadMe/
    │   ├── i0xReadMe.html
    │   └── index.html
    │
    ├── Scripts/
    ├── Styles/
    ├── build.bat
    ├── attack.cpp
    ├── bitboards.cpp
    ├── board.cpp
    ├── data.cpp
    ├── evaluate.cpp
    ├── hashkeys.cpp
    ├── init.cpp
    ├── io.cpp
    ├── main.cpp
    ├── makemove.cpp
    ├── movegen.cpp
    ├── polybook.cpp
    ├── search.cpp
    └── ...
```

## 🏆 Rating Lists & Competitive Use

i0x is designed with competitive chess-engine evaluation and UCI-based deployment in mind.

Potential evaluation and deployment platforms include:

- CCRL (Computer Chess Rating Lists)
- CEGT (Chess Engines Grand Tournament)
- Lichess Bot integration

Actual rating-list participation and online deployment require separate submission, testing, and configuration.

## 🗺️ Roadmap

- [ ] Further optimize search performance.
- [ ] Improve evaluation heuristics.
- [ ] Expand opening-book support.
- [ ] Perform extensive tournament testing.
- [ ] Improve engine documentation.
- [ ] Explore competitive rating-list submissions.

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a Pull Request.

For bugs or feature requests, use [GitHub Issues](https://github.com/superi0x/i0x-Chess/issues).

## 📜 License

This project is distributed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  **Built with C++ and a passion for chess. ♟**
</p>

<p align="center">
  <a href="https://github.com/superi0x">GitHub Profile</a> •
  <a href="https://github.com/superi0x/i0x-Chess">Repository</a> •
  <a href="https://github.com/superi0x/i0x-Chess/releases/latest">Latest Release</a>
</p>
