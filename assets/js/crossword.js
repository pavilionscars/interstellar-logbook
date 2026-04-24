/* ==========================================================
   CROSSWORD PUZZLE + MUSIC PLAYER
   ========================================================== */

// ==========================================================
// CROSSWORD DATA - GANTI JAWABAN SESUAI KEINGINAN
// ==========================================================
// Grid 7x7. Tiap cell punya: { letter, number?, isHeart? }
// null = blocked (kotak merah)
//
// Layout grid untuk contoh ini:
// Row 0: . H A P P Y .        (across #1 dari kolom 1)
// Row 1: C A N D L E S .
// Row 2: . . . . . . .
// Row 3: B L U E . . . .      (across #2 dari kolom 0)
// Row 4: . . . . . . .
// Row 5: A P R I L . S        (across #3)
// Row 6: . . . . . E A         (dst)

// Untuk simpel, pakai 2 word di grid 7x7:
// Across 1 (row 0): HAPPY → huruf H-A-P-P-Y di kolom 1-5
// Across 2 (row 3): APRIL → huruf A-P-R-I-L di kolom 1-5
// Down 1 (kolom 1): HAPPY → H di (0,1), A di (1,1), P di (2,1), P di (3,1), Y di (4,1) - tapi conflict
//
// Mari buat yang lebih sederhana:
const GRID_SIZE = 7;

// Format: { row, col, letter, number?, isHeart?, acrossClue?, downClue? }
// null berarti blocked cell

const crosswordData = {
  // Answer words
  words: [
    { word: 'HAPPY',  row: 0, col: 1, direction: 'across', clueNum: 1 }, // CLUE ACROSS 1
    { word: 'CAKE',   row: 2, col: 0, direction: 'across', clueNum: 2 }, // CLUE ACROSS 2
    { word: 'HAPPY',  row: 0, col: 1, direction: 'down',   clueNum: 1 }, // DOWN 1
    { word: 'CAKE',   row: 2, col: 0, direction: 'down',   clueNum: 2 }, // DOWN 2
    { word: 'PINK',   row: 0, col: 4, direction: 'down',   clueNum: 3 }, // DOWN 3
  ],
  // Decorative heart positions (just visual)
  hearts: [
    { row: 1, col: 5 },
    { row: 3, col: 2 },
    { row: 5, col: 4 },
  ]
};

// Simpler approach: predefine grid manually
// null = blocked
// string = expected letter
const gridLayout = [
  [null, 'H', 'A', 'P', 'P', 'Y', null],  // ACROSS #1: HAPPY
  [null, 'A', null, 'I', null, null, null],
  ['C',  'A', 'K', 'E', null, null, null], // ACROSS #2: CAKE (overlaps col 1)
  [null, 'P', null, null, null, null, null],
  [null, 'P', 'I', 'N', 'K', null, null],  // no - wait, we want PINK down
  [null, 'Y', null, null, null, null, null],
  [null, null, null, null, null, null, null],
];

// Let's redesign the grid to be cleaner:
// HAPPY across at row 0, cols 1-5
// CAKE across at row 2, cols 0-3 (K overlaps col 2)
// HAPPY down at col 1, rows 0-4 (A shared)
// Actually I'll simplify to an understandable 5x7 layout

// FINAL SIMPLIFIED GRID:
// Down words: HAPPY (col 1), PINK (col 3)
// Across words: HAPPY (row 0), CAKE (row 2), APRIL (row 4)
//
// Row 0: _ H A P P Y _     <- HAPPY across
// Row 1: _ A _ I _ _ _     (A from HAPPY-down, I from PINK-down)
// Row 2: C A K E _ _ _     <- CAKE across (A overlaps HAPPY-down col 1)
// Row 3: _ P _ N _ _ _     (P from HAPPY-down, N from PINK-down)
// Row 4: A P R I L _ _     <- APRIL across (P=HAPPY down col 1, I=PINK down col 3)
// Row 5: _ Y _ K _ _ _     (Y from HAPPY-down, K from PINK-down)
// Row 6: _ _ _ _ _ _ _

const finalGrid = [
  [null, 'H', 'A', 'P', 'P', 'Y', null],
  [null, 'A', null, 'I', null, null, null],
  ['C',  'A', 'K', 'E', null, null, null],
  [null, 'P', null, 'N', null, null, null],
  ['A',  'P', 'R', 'I', 'L', null, null],
  [null, 'Y', null, 'K', null, null, null],
  [null, null, null, null, null, null, null],
];

// Cell numbers shown in corners: { "row,col": number }
const cellNumbers = {
  '0,1': 1,  // HAPPY across + HAPPY down
  '0,3': 3,  // PINK down
  '2,0': 2,  // CAKE across
  '4,0': '★', // (decorative)
};

// Hearts as decoration in empty cells (purely visual)
const heartCells = new Set(['1,4', '3,4', '5,4', '5,0', '3,0']);

// ==========================================================
// BUILD GRID IN DOM
// ==========================================================
const grid = document.getElementById('crosswordGrid');

for (let r = 0; r < finalGrid.length; r++) {
  for (let c = 0; c < finalGrid[r].length; c++) {
    const cell = document.createElement('div');
    cell.classList.add('cw-cell');

    const expected = finalGrid[r][c];

    if (expected === null) {
      // Blocked cell
      cell.classList.add('blocked');

      // Decorative heart
      if (heartCells.has(`${r},${c}`)) {
        cell.innerHTML = '<span style="color: #FBEAF0; font-size: 14px;">♡</span>';
      }
    } else {
      // Number in corner
      const numKey = `${r},${c}`;
      if (cellNumbers[numKey] !== undefined) {
        const num = document.createElement('span');
        num.classList.add('cell-num');
        num.textContent = cellNumbers[numKey];
        cell.appendChild(num);
      }

      // Input field
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.dataset.expected = expected;
      input.dataset.row = r;
      input.dataset.col = c;

      // Auto-jump to next cell
      input.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
        if (e.target.value) {
          // Try to focus next input
          const nextInput = findNextInput(r, c);
          if (nextInput) nextInput.focus();
        }
      });

      // Backspace goes to previous
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value) {
          const prevInput = findPrevInput(r, c);
          if (prevInput) prevInput.focus();
        }
      });

      cell.appendChild(input);
    }

    grid.appendChild(cell);
  }
}

function findNextInput(r, c) {
  const inputs = grid.querySelectorAll('input');
  for (const inp of inputs) {
    const ir = parseInt(inp.dataset.row);
    const ic = parseInt(inp.dataset.col);
    if ((ir === r && ic > c) || ir > r) {
      return inp;
    }
  }
  return null;
}

function findPrevInput(r, c) {
  const inputs = Array.from(grid.querySelectorAll('input')).reverse();
  for (const inp of inputs) {
    const ir = parseInt(inp.dataset.row);
    const ic = parseInt(inp.dataset.col);
    if ((ir === r && ic < c) || ir < r) {
      return inp;
    }
  }
  return null;
}

// ==========================================================
// CHECK ANSWER
// ==========================================================
const checkBtn = document.getElementById('checkBtn');
const crosswordMsg = document.getElementById('crosswordMsg');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const confettiContainer = document.getElementById('confettiContainer');

checkBtn.addEventListener('click', () => {
  const inputs = grid.querySelectorAll('input');
  let allCorrect = true;
  let anyFilled = false;

  inputs.forEach(inp => {
    const expected = inp.dataset.expected.toUpperCase();
    const entered = inp.value.trim().toUpperCase();
    const cell = inp.parentElement;

    cell.classList.remove('correct', 'wrong');

    if (entered) anyFilled = true;

    if (entered === expected) {
      cell.classList.add('correct');
    } else {
      cell.classList.add('wrong');
      allCorrect = false;
    }
  });

  if (!anyFilled) {
    crosswordMsg.textContent = 'isi dulu kotak-kotaknya ♡';
    return;
  }

  if (allCorrect) {
    crosswordMsg.textContent = 'semua benar ♡ ✨';
    launchConfetti();
    setTimeout(() => {
      showSuccessModal();
    }, 1200);
  } else {
    crosswordMsg.textContent = 'ada yang belum tepat... coba lagi ♡';
  }
});

function showSuccessModal() {
  successModal.classList.remove('hidden');
  successModal.classList.add('flex');
}

closeModal.addEventListener('click', () => {
  successModal.classList.add('hidden');
  successModal.classList.remove('flex');
});

// ==========================================================
// CONFETTI EFFECT
// ==========================================================
function launchConfetti() {
  confettiContainer.classList.remove('hidden');
  const colors = ['#E24B4A', '#F4C0D1', '#FBEAF0', '#FFC700', '#C0DD97', '#FFFFFF'];
  const symbols = ['♡', '★', '✨', '✦'];

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = Math.random() * 100 + '%';
    piece.style.animationDelay = Math.random() * 2 + 's';
    piece.style.fontSize = (12 + Math.random() * 12) + 'px';
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.background = 'transparent';
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.width = 'auto';
    piece.style.height = 'auto';
    confettiContainer.appendChild(piece);
  }

  setTimeout(() => {
    confettiContainer.innerHTML = '';
    confettiContainer.classList.add('hidden');
  }, 4000);
}

// ==========================================================
// MUSIC PLAYER
// ==========================================================
const audio = document.getElementById('bgAudio');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');

audio.volume = 0.4; // Volume default 40%

let isPlaying = false;

playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    playIcon.textContent = '▶';
    isPlaying = false;
  } else {
    audio.play().then(() => {
      playIcon.textContent = '❚❚';
      isPlaying = true;
    }).catch(err => {
      console.warn('Autoplay blocked:', err);
      alert('klik tombol lagi ya buat play musik ♡');
    });
  }
});

// Try autoplay on load (biasanya diblok browser, tapi dicoba dulu)
window.addEventListener('load', () => {
  audio.play().then(() => {
    playIcon.textContent = '❚❚';
    isPlaying = true;
  }).catch(() => {
    // Autoplay blocked - user needs to click play
    console.log('Autoplay blocked - user must click play');
  });
});
