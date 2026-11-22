# -i0x Chess Engine (C++ Edition)

**-i0x** (pronounced *i-zero-x*) is a tournament-ready, UCI-compliant chess engine written in **C++**. It features a 120-square mailbox board representation, 64-bit bitboards, alpha-beta minimax search with iterative deepening and quiescence, move ordering heuristics, and PolyGlot opening book support.

> 🌐 **Interactive Web Documentation**: Open [`ReadMe/i0xReadMe.html`](ReadMe/i0xReadMe.html) (or `ReadMe/index.html`) in your browser to view the interactive documentation with live UCI terminal simulation, chessboard visualizer, and registration guide!

---

## 🌟 Highlights & Features
- **Language**: Modern C++ (C++11 standard, compiled with `g++`).
- **Board Representation**:
  - **120-square Mailbox (10x12 board)**: Simplifies ray-casting and boundary detection by giving offboard squares values without slow boundary checking.
  - **Bitboards (64-bit unsigned integers - `uint64_t`)**: Used for fast pawn structure analysis, open files, passed pawns, and bitwise manipulations.
- **Move Generation**:
  - Legal & Pseudo-legal move generator for all pieces, including castling, en-passant, and pawn promotions.
  - Separate quiet move generator and capture generator (`GenerateAllCaps`) for quiescence search.
- **Search Algorithm**:
  - **Alpha-Beta Minimax Search** with **Iterative Deepening**.
  - **Quiescence Search** to prevent the horizon effect by examining captures until a quiet position is reached.
  - **Move Ordering Heuristics**:
    - **MVV-LVA** (Most Valuable Victim - Least Valuable Attacker) for ordering captures.
    - **Killer Move Heuristic** (storing 2 killer moves per ply).
    - **History Heuristic** (tracking quiet moves that caused cutoffs).
  - **Transposition Table (Hash Table)** with Zobrist Keys for detecting 3-fold repetition and reusing previously evaluated subtrees.
- **Opening Book**:
  - Integrated **PolyGlot opening book reader** (`polybook.cpp`) reading `performance.bin`.
- **Protocol Support**:
  - **UCI (Universal Chess Interface)**: Play via standard chess GUIs like **Arena**, **Cutechess**, **Banksia**, or as an online **Lichess bot**.
  - **XBoard / WinBoard**: Classic protocol support.
  - **Interactive Console Mode**: Play and test directly inside your terminal!

---

## 📂 Project Structure

| File | Purpose |
| :--- | :--- |
| [defs.h](defs.h) | Central header defining constants, board structures (`S_BOARD`), move encoding, and function prototypes. |
| [main.cpp](main.cpp) | Application entry point (`main()`), mode selector (`uci`, `xboard`, `i0x`). |
| [bitboards.cpp](bitboards.cpp) | 64-bit bitboard operations: `PopBit`, `CountBits`, `PrintBitBoard`. |
| [board.cpp](board.cpp) | Board management, FEN parsing (`ParseFen`), board state validation, printing. |
| [data.cpp](data.cpp) | Piece values, lookup tables, bitboard masks, square-to-index mappings. |
| [attack.cpp](attack.cpp) | Square attack detection (`SqAttacked`): checks if a square is attacked by a given side. |
| [io.cpp](io.cpp) | String/notation conversions: algebraic moves (`e2e4`, `b7b8q`), square notation, move printing. |
| [movegen.cpp](movegen.cpp) | Move generator for pseudo-legal moves, captures, promotions, and castling. |
| [makemove.cpp](makemove.cpp) | `MakeMove()` and `TakeMove()` with full undo history (`S_UNDO`). |
| [evaluate.cpp](evaluate.cpp) | Positional evaluation function: material, piece-square tables, pawn structure. |
| [search.cpp](search.cpp) | Alpha-Beta minimax search, iterative deepening, time management. |
| [pvtable.cpp](pvtable.cpp) | Transposition table and Principal Variation table routines. |
| [hashkeys.cpp](hashkeys.cpp) | Zobrist hash key generator (`GeneratePosKey`). |
| [polybook.cpp](polybook.cpp) | PolyGlot opening book loader and move picker (`performance.bin`). |
| [polykeys.cpp](polykeys.cpp) | 64-bit random keys for PolyGlot opening book hashing. |
| [uci.cpp](uci.cpp) | Universal Chess Interface (UCI) parser and game loop. |
| [xboard.cpp](xboard.cpp) | XBoard protocol and interactive console UI (`Console_Loop`). |
| [misc.cpp](misc.cpp) | Cross-platform millisecond timers and non-blocking terminal input interrupt. |
| [validate.cpp](validate.cpp) | Internal debugging, assertion testing, and sanity checks. |
| [perft.cpp](perft.cpp) | Performance testing tool (Perft) for verifying move generator accuracy against known node counts. |
| `performance.bin` | PolyGlot opening book data file. |
| [Makefile](Makefile) | Makefile for GNU Make / `mingw32-make`. |
| [build.bat](build.bat) | One-click Windows build script. |

---

## 🛠️ How to Compile

### Method 1: Using `build.bat` (Easiest on Windows)
Simply double-click `build.bat` or run in terminal:
```powershell
.\build.bat
```

### Method 2: Using `mingw32-make`
```powershell
mingw32-make
```

### Method 3: Direct `g++` Command
```powershell
g++ -O2 -Wall -std=c++11 *.cpp -o i0x.exe
```

---

## 🎮 How to Run and Play

### 1. Interactive Console Mode
Open your terminal in the directory and run:
```powershell
.\i0x.exe
```
When prompted, type:
```text
i0x
```
You can now play interactively!
- Type `print` to see the ASCII board.
- Type moves in coordinate notation, for example: `e2e4`, `g1f3`, etc.
- Type `go` to tell the computer to calculate and make its move.
- Type `help` for a full list of console commands.
- Type `quit` to exit.

### 2. GUI Mode (Arena, Cutechess, etc.)
1. Open your favorite Chess GUI (e.g. **Arena Chess GUI** or **Cutechess**).
2. Go to **Engines** -> **Install New Engine**.
3. Select `i0x.exe`.
4. The GUI will detect it as a **UCI** engine named `i0x 1.0`!

---

## 🏆 Rating Lists & Engine Registration

### 1. CCRL (Computer Chess Rating Lists)
CCRL is the gold standard rating list for chess engines.
- **Submission Requirements**: Complete UCI compliance, deterministic moves, zero crashes under standard time controls.
- **How to Submit**: Create a GitHub Release with `i0x.exe` and `performance.bin`, then post on the [TalkChess CCRL Submissions](http://talkchess.com/forum/viewforum.php?f=2) thread or CCRL portal.

### 2. Lichess Bot Account
Host **-i0x** as an official verified BOT on Lichess:
1. Create a dedicated Lichess account (e.g. `i0x-bot`).
2. Generate an API Access Token with `bot:play` permission under *Preferences ➔ API Access Tokens*.
3. Upgrade the account using the Lichess API:
   ```bash
   curl -d '' https://lichess.org/api/bot/account/upgrade -H "Authorization: Bearer <YOUR_API_TOKEN>"
   ```
4. Run [lichess-bot](https://github.com/ShashCode/lichess-bot) with `i0x.exe` configured in `config.yml`.

### 3. Automated Local Matches (Cutechess-cli)
Benchmark `-i0x` against other engines locally:
```bash
cutechess-cli -engine cmd=i0x.exe name=i0x proto=uci -engine cmd=tscp.exe name=tscp proto=xboard -each tc=40/60 -games 100 -pgnout matches.pgn
```
