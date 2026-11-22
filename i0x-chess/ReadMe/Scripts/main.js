// main.js - Interactive features for -i0x Documentation

function copyCommand() {
  const code = document.getElementById("cmd-text").innerText;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById("copy-btn");
    btn.innerHTML = '✓ Copied!';
    btn.style.background = '#10b981';
    btn.style.color = '#ffffff';
    setTimeout(() => {
      btn.innerHTML = '📋 Copy';
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  });
}

// Terminal Simulator
const terminalBody = document.getElementById("terminal-body");

const TERMINAL_OUTPUTS = {
  uci: [
    { type: 'cmd', text: 'uci' },
    { type: 'out', text: 'id name i0x 1.0' },
    { type: 'out', text: 'id author i0x' },
    { type: 'out', text: 'option name Hash type spin default 64 min 4 max 1024' },
    { type: 'out', text: 'option name Book type check default true' },
    { type: 'cyan', text: 'uciok' }
  ],
  isready: [
    { type: 'cmd', text: 'isready' },
    { type: 'cyan', text: 'readyok' }
  ],
  position: [
    { type: 'cmd', text: 'position startpos' },
    { type: 'out', text: 'Game Board:' },
    { type: 'out', text: '8  r n b q k b n r' },
    { type: 'out', text: '7  p p p p p p p p' },
    { type: 'out', text: '6  . . . . . . . .' },
    { type: 'out', text: '5  . . . . . . . .' },
    { type: 'out', text: '4  . . . . . . . .' },
    { type: 'out', text: '3  . . . . . . . .' },
    { type: 'out', text: '2  P P P P P P P P' },
    { type: 'out', text: '1  R N B Q K B N R' },
    { type: 'out', text: '   a b c d e f g h' },
    { type: 'yellow', text: 'side:w enPas:99 castle:KQkq PosKey:4c771354dcba3180' }
  ],
  go: [
    { type: 'cmd', text: 'go movetime 1000' },
    { type: 'out', text: 'Seen Go..' },
    { type: 'out', text: 'time:950 start:6966812 stop:6967762 depth:64 timeset:1' },
    { type: 'out', text: 'info score cp 24 depth 1 nodes 28 time 2 pv c2c4' },
    { type: 'out', text: 'info score cp 32 depth 2 nodes 115 time 9 pv c2c4 e7e5' },
    { type: 'out', text: 'info score cp 30 depth 4 nodes 1824 time 45 pv c2c4 e7e5 b1c3' },
    { type: 'cyan', text: 'bestmove c2c4' }
  ],
  perft: [
    { type: 'cmd', text: 'perft 3' },
    { type: 'out', text: 'Starting Test To Depth:3' },
    { type: 'out', text: 'move 1 : a2a3 : 380' },
    { type: 'out', text: 'move 2 : b2b3 : 420' },
    { type: 'out', text: 'move 3 : c2c4 : 441' },
    { type: 'out', text: 'move 4 : d2d4 : 539' },
    { type: 'out', text: 'move 5 : e2e4 : 599' },
    { type: 'out', text: '...' },
    { type: 'cyan', text: 'Test Complete : 8902 nodes visited in 4ms' }
  ],
  clear: []
};

function runTermCmd(cmdKey) {
  if (cmdKey === 'clear') {
    terminalBody.innerHTML = `
      <div class="terminal-line">
        <span class="terminal-prompt">i0x@uci:~$</span>
        <span>./i0x.exe</span>
      </div>
      <div class="terminal-line">
        <span class="terminal-text-cyan">Welcome to i0x! Type 'i0x' for console mode...</span>
      </div>
    `;
    return;
  }

  const lines = TERMINAL_OUTPUTS[cmdKey];
  if (!lines) return;

  lines.forEach(item => {
    const div = document.createElement("div");
    div.className = "terminal-line";
    if (item.type === 'cmd') {
      div.innerHTML = `<span class="terminal-prompt">i0x@uci:~$</span><span>${item.text}</span>`;
    } else if (item.type === 'cyan') {
      div.innerHTML = `<span class="terminal-text-cyan">${item.text}</span>`;
    } else if (item.type === 'yellow') {
      div.innerHTML = `<span class="terminal-text-yellow">${item.text}</span>`;
    } else {
      div.innerHTML = `<span>${item.text}</span>`;
    }
    terminalBody.appendChild(div);
  });

  terminalBody.scrollTop = terminalBody.scrollHeight;
}

// Interactive Chessboard
const BOARD_PRESETS = {
  startpos: {
    name: "Standard Starting Position",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    desc: "The initial chess layout before any move is played.",
    board: [
      ['♜','♞','♝','♛','♚','♝','♞','♜'],
      ['♟','♟','♟','♟','♟','♟','♟','♟'],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['♙','♙','♙','♙','♙','♙','♙','♙'],
      ['♖','♘','♗','♕','♔','♗','♘','♖']
    ]
  },
  scholars: {
    name: "Scholar's Mate",
    fen: "r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
    desc: "White threatens immediate checkmate with Qxf7#.",
    board: [
      ['♜','','♝','♛','♚','♝','','♜'],
      ['♟','♟','♟','♟','','♟','♟','♟'],
      ['','','♞','','','','',''],
      ['','','','','♟','','',''],
      ['','','♗','','♞','','',''],
      ['','','','','','♕','',''],
      ['♙','♙','♙','♙','','♙','♙','♙'],
      ['♖','♘','♗','','♔','','♘','♖']
    ]
  },
  sicilian: {
    name: "Sicilian Defense (Open)",
    fen: "r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
    desc: "1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 - dynamic counter-attacking position.",
    board: [
      ['♜','','♝','♛','♚','♝','♞','♜'],
      ['♟','♟','','♟','♟','♟','♟','♟'],
      ['','','♞','','','','',''],
      ['','','','','','','',''],
      ['','','','♘','♙','','',''],
      ['','','','','','','',''],
      ['♙','♙','♙','','','♙','♙','♙'],
      ['♖','♘','♗','♕','♔','♗','','♖']
    ]
  },
  endgame: {
    name: "King & Pawn Endgame",
    fen: "8/4k3/8/4P3/8/8/8/4K3 w - - 0 1",
    desc: "Key opposition and passed pawn evaluation test.",
    board: [
      ['','','','','','','',''],
      ['','','','','♚','','',''],
      ['','','','','','','',''],
      ['','','','','♙','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','♔','','','']
    ]
  }
};

function renderBoard(presetKey) {
  const preset = BOARD_PRESETS[presetKey];
  if (!preset) return;

  const boardEl = document.getElementById("chess-board-grid");
  boardEl.innerHTML = '';

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement("div");
      const isLight = (r + c) % 2 === 0;
      sq.className = `sq ${isLight ? 'light' : 'dark'}`;
      sq.innerText = preset.board[r][c];
      boardEl.appendChild(sq);
    }
  }

  document.getElementById("board-name").innerText = preset.name;
  document.getElementById("board-fen").innerText = preset.fen;
  document.getElementById("board-desc").innerText = preset.desc;
}

// Initial Board Setup
document.addEventListener("DOMContentLoaded", () => {
  renderBoard('startpos');
});
