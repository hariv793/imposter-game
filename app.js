/* ==========================================================================
   IMPOSTER SOCIAL DEDUCTION GAME ENGINE (JS)
   ========================================================================== */

// --- 1. WORD BANK DATASET ---
const DEFAULT_WORD_PACKS = [
  {
    id: "food",
    name: "Food & Dining",
    icon: "🍕",
    pairs: [
      { secret: "Pizza", hint: "Cheesy flatbread baked with toppings", alt: "Burger" },
      { secret: "Sushi", hint: "Japanese seasoned rice roll with seaweed and filling", alt: "Sashimi" },
      { secret: "Tacos", hint: "Folded Mexican tortilla with savory meat and salsa", alt: "Burrito" },
      { secret: "Ice Cream", hint: "Frozen sweet dairy dessert served in cones or bowls", alt: "Gelato" },
      { secret: "Pancakes", hint: "Flat round breakfast cakes served stacked with syrup", alt: "Waffles" },
      { secret: "French Fries", hint: "Deep-fried golden potato strips seasoned with salt", alt: "Onion Rings" },
      { secret: "Chocolate", hint: "Sweet dark or milk confection made from cacao beans", alt: "Candy Bar" },
      { secret: "Ramen", hint: "Japanese noodle soup with broth, pork, and soft egg", alt: "Pho" },
      { secret: "Croissant", hint: "Flaky buttery crescent-shaped French pastry", alt: "Donut" },
      { secret: "Pasta", hint: "Italian boiled dough dish served with marinara or pesto", alt: "Lasagna" }
    ]
  },
  {
    id: "tech",
    name: "Tech & Gadgets",
    icon: "💻",
    pairs: [
      { secret: "Smartphone", hint: "Handheld touchscreen computer with camera and cellular", alt: "Tablet" },
      { secret: "Laptop", hint: "Portable folding personal computer with keyboard", alt: "Desktop PC" },
      { secret: "Headphones", hint: "Audio drivers worn over ears for private music listening", alt: "Earbuds" },
      { secret: "Drone", hint: "Unmanned multi-rotor flying camera device", alt: "Helicopter" },
      { secret: "Smartwatch", hint: "Wrist gadget tracking steps, heart rate, and alerts", alt: "Fitness Band" },
      { secret: "VR Headset", hint: "Goggles displaying 3D immersive virtual reality", alt: "AR Glasses" },
      { secret: "Gamepad", hint: "Handheld controller with joysticks used for video games", alt: "Joystick" },
      { secret: "Power Bank", hint: "Portable battery pack used to recharge phones on the go", alt: "Charger" }
    ]
  },
  {
    id: "popculture",
    name: "Pop Culture & Heroes",
    icon: "🦸",
    pairs: [
      { secret: "Batman", hint: "Masked Gotham superhero using high-tech gadgets and batmobile", alt: "Superman" },
      { secret: "Harry Potter", hint: "Boy wizard with lightning scar attending Hogwarts academy", alt: "Lord Voldemort" },
      { secret: "Spider-Man", hint: "Queens superhero who climbs walls and shoots web threads", alt: "Iron Man" },
      { secret: "Star Wars", hint: "Sci-fi space opera with Jedi, Lightsabers, and the Force", alt: "Star Trek" },
      { secret: "Avengers", hint: "Team of Earth's mightiest heroes fighting cosmic villains", alt: "Justice League" },
      { secret: "Barbie", hint: "Famous pink fashion doll living in a dreamhouse", alt: "Polly Pocket" },
      { secret: "Minecraft", hint: "3D sandbox block-building game with Creepers and Steve", alt: "Roblox" }
    ]
  },
  {
    id: "animals",
    name: "Animals & Nature",
    icon: "🦁",
    pairs: [
      { secret: "Penguin", hint: "Flightless waddling bird wearing a black and white tuxedo", alt: "Puffin" },
      { secret: "Chameleon", hint: "Reptile famous for changing skin colors and long tongue", alt: "Iguana" },
      { secret: "Cheetah", hint: "Spotted land feline famous for explosive sprinting speed", alt: "Leopard" },
      { secret: "Dolphin", hint: "Intelligent sea mammal known for acrobatic leaps and clicks", alt: "Whale" },
      { secret: "Owl", hint: "Nocturnal hunting bird that rotates head almost 360 degrees", alt: "Falcon" },
      { secret: "Kangaroo", hint: "Australian marsupial that hops fast and carries babies in a pouch", alt: "Wallaby" },
      { secret: "Octopus", hint: "8-armed intelligent sea creature that squirts ink", alt: "Squid" }
    ]
  },
  {
    id: "objects",
    name: "Everyday Objects",
    icon: "🎒",
    pairs: [
      { secret: "Umbrella", hint: "Collapsible canopy shield used to keep dry during rain", alt: "Raincoat" },
      { secret: "Sunglasses", hint: "Tinted protective eyewear worn in bright sunlight", alt: "Goggles" },
      { secret: "Backpack", hint: "Two-strap shoulder bag used by students and travelers", alt: "Suitcase" },
      { secret: "Clock", hint: "Timekeeping device with numbered dial or digital numbers", alt: "Watch" },
      { secret: "Mirror", hint: "Reflective glass pane reflecting optical imagery", alt: "Window" },
      { secret: "Toothbrush", hint: "Small bristle tool used with toothpaste to clean teeth", alt: "Floss" }
    ]
  },
  {
    id: "places",
    name: "World Places",
    icon: "🗽",
    pairs: [
      { secret: "Eiffel Tower", hint: "Iconic wrought-iron lattice tower located in Paris", alt: "Louvre Museum" },
      { secret: "Pyramids", hint: "Ancient monumental triangular stone tombs in Egypt", alt: "Sphinx" },
      { secret: "Statue of Liberty", hint: "Colossal green copper torch-bearing statue in NYC", alt: "Golden Gate Bridge" },
      { secret: "Taj Mahal", hint: "White marble mausoleum built in Agra, India", alt: "Colosseum" },
      { secret: "Grand Canyon", hint: "Immense steep red rock river gorge in Arizona", alt: "Mount Everest" }
    ]
  }
];

// --- 2. AUDIO SYNTHESIZER (WEB AUDIO API) ---
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.2) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio synthesis error:", e);
    }
  }

  playFlip() {
    this.playTone(400, 'triangle', 0.08, 0.15);
    setTimeout(() => this.playTone(600, 'sine', 0.12, 0.2), 60);
  }

  playTick() {
    this.playTone(800, 'sine', 0.04, 0.1);
  }

  playUrgentTick() {
    this.playTone(1200, 'square', 0.06, 0.15);
  }

  playEliminate() {
    this.playTone(300, 'sawtooth', 0.2, 0.25);
    setTimeout(() => this.playTone(150, 'sawtooth', 0.4, 0.3), 150);
  }

  playVictory() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C E G C
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 'triangle', 0.3, 0.25), idx * 120);
    });
  }
}

const audio = new SoundEngine();

// --- 3. STATE MANAGEMENT ---
const state = {
  players: [
    { id: 1, name: "Alice", score: 0 },
    { id: 2, name: "Bob", score: 0 },
    { id: 3, name: "Charlie", score: 0 },
    { id: 4, name: "Diana", score: 0 }
  ],
  gameMode: "clue", // 'clue' or 'undercover'
  imposterCount: 1,
  discussionTime: 45,
  selectedCategoryId: "food",
  customPacks: [],
  
  // Active Game State
  activeWordPair: null,
  assignedRoles: [], // { playerId, name, role: 'civilian'|'imposter', wordOrHint: '' }
  revealIndex: 0,
  turnOrder: [],
  selectedVotePlayerId: null,
  eliminatedImposter: null,
  
  // Timer State
  timerRemaining: 0,
  timerInterval: null,
  timerPaused: false,
  
  // Session Stats
  civilianWins: 0,
  imposterWins: 0
};

// --- 4. DOM ELEMENTS ---
const elements = {
  // Screens
  screens: {
    lobby: document.getElementById('lobbyScreen'),
    reveal: document.getElementById('revealScreen'),
    discussion: document.getElementById('discussionScreen'),
    voting: document.getElementById('votingScreen'),
    gameOver: document.getElementById('gameOverScreen')
  },
  
  // Lobby Elements
  playerCountLabel: document.getElementById('playerCountLabel'),
  playerNameInput: document.getElementById('playerNameInput'),
  addPlayerBtn: document.getElementById('addPlayerBtn'),
  playerList: document.getElementById('playerList'),
  categoriesGrid: document.getElementById('categoriesGrid'),
  startGameBtn: document.getElementById('startGameBtn'),
  customCategoryBtn: document.getElementById('customCategoryBtn'),

  // Reveal Elements
  revealProgressText: document.getElementById('revealProgressText'),
  revealProgressBar: document.getElementById('revealProgressBar'),
  passShield: document.getElementById('passShield'),
  targetPlayerName: document.getElementById('targetPlayerName'),
  revealSecretBtn: document.getElementById('revealSecretBtn'),
  secretCard: document.getElementById('secretCard'),
  roleBadge: document.getElementById('roleBadge'),
  cardLabelHeader: document.getElementById('cardLabelHeader'),
  secretWordDisplay: document.getElementById('secretWordDisplay'),
  secretDetailNote: document.getElementById('secretDetailNote'),
  cardCategoryName: document.getElementById('cardCategoryName'),
  hideSecretBtn: document.getElementById('hideSecretBtn'),

  // Discussion Elements
  turnOrderList: document.getElementById('turnOrderList'),
  timerContainer: document.getElementById('timerContainer'),
  timerText: document.getElementById('timerText'),
  timerCircleProgress: document.getElementById('timerCircleProgress'),
  toggleTimerBtn: document.getElementById('toggleTimerBtn'),
  proceedToVoteBtn: document.getElementById('proceedToVoteBtn'),

  // Voting Elements
  votingGrid: document.getElementById('votingGrid'),
  confirmVoteBtn: document.getElementById('confirmVoteBtn'),

  // Game Over Elements
  victoryHeader: document.getElementById('victoryHeader'),
  victoryIcon: document.getElementById('victoryIcon'),
  victoryTitle: document.getElementById('victoryTitle'),
  victorySubtitle: document.getElementById('victorySubtitle'),
  summaryCivilianWord: document.getElementById('summaryCivilianWord'),
  summaryImposterBox: document.getElementById('summaryImposterBox'),
  summaryImposterLabel: document.getElementById('summaryImposterLabel'),
  summaryImposterContent: document.getElementById('summaryImposterContent'),
  rolesList: document.getElementById('rolesList'),
  scoreboardList: document.getElementById('scoreboardList'),
  playAgainBtn: document.getElementById('playAgainBtn'),
  backToLobbyBtn: document.getElementById('backToLobbyBtn'),

  // Modals & Header
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  rulesBtn: document.getElementById('rulesBtn'),
  rulesModal: document.getElementById('rulesModal'),
  lastChanceModal: document.getElementById('lastChanceModal'),
  customPackModal: document.getElementById('customPackModal'),
  eliminatedImposterName: document.getElementById('eliminatedImposterName'),
  imposterGuessInput: document.getElementById('imposterGuessInput'),
  submitGuessBtn: document.getElementById('submitGuessBtn'),
  customWordForm: document.getElementById('customWordForm')
};

// --- 5. INITIALIZATION & SETUP ---
function init() {
  loadCustomPacksFromStorage();
  renderPlayerChips();
  renderCategoryCards();
  bindEvents();
}

function loadCustomPacksFromStorage() {
  try {
    const saved = localStorage.getItem('imposter_custom_packs');
    if (saved) {
      state.customPacks = JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to load custom packs:", e);
  }
}

function switchScreen(targetScreenId) {
  Object.values(elements.screens).forEach(screen => {
    screen.classList.remove('active');
  });
  elements.screens[targetScreenId].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 6. LOBBY CONTROLS ---
function renderPlayerChips() {
  elements.playerList.innerHTML = '';
  state.players.forEach((p, idx) => {
    const chip = document.createElement('div');
    chip.className = 'player-chip';
    chip.innerHTML = `
      <span>${p.name}</span>
      <span class="remove-chip" data-idx="${idx}">&times;</span>
    `;
    elements.playerList.appendChild(chip);
  });

  elements.playerCountLabel.textContent = state.players.length;
}

function addPlayer(inputVal) {
  if (!inputVal) return;
  const names = inputVal.split(',').map(n => n.trim()).filter(n => n.length > 0);
  if (names.length === 0) return;

  if (state.players.length + names.length > 50) {
    alert("Maximum 50 players allowed.");
    return;
  }

  names.forEach(name => {
    state.players.push({
      id: Date.now() + Math.random(),
      name: name.substring(0, 20),
      score: 0
    });
  });

  elements.playerNameInput.value = '';
  renderPlayerChips();
  updateImposterStepperLimits();
}

function removePlayer(index) {
  if (state.players.length <= 3) {
    alert("Minimum 3 players required for the game!");
    return;
  }
  state.players.splice(index, 1);
  renderPlayerChips();
  updateImposterStepperLimits();
}

function setPresetPlayers(count) {
  state.players = [];
  for (let i = 1; i <= count; i++) {
    state.players.push({ id: i, name: `Player ${i}`, score: 0 });
  }
  if (count >= 15) {
    state.imposterCount = 3;
  } else if (count >= 10) {
    state.imposterCount = 2;
  } else {
    state.imposterCount = 1;
  }
  renderPlayerChips();
  updateImposterStepperLimits();
}

function updateImposterStepperLimits() {
  const maxImposters = Math.max(1, Math.min(15, state.players.length - 1));
  if (state.imposterCount > maxImposters) {
    state.imposterCount = maxImposters;
  }
  const display = document.getElementById('imposterCountDisplay');
  const label = document.getElementById('imposterCountLabel');
  if (display) display.textContent = state.imposterCount;
  if (label) label.textContent = state.imposterCount > 1 ? 'Imposters' : 'Imposter';
}

function renderCategoryCards() {
  elements.categoriesGrid.innerHTML = '';
  const allCategories = [...DEFAULT_WORD_PACKS, ...state.customPacks];

  allCategories.forEach(cat => {
    const card = document.createElement('div');
    card.className = `category-card ${cat.id === state.selectedCategoryId ? 'selected' : ''}`;
    card.dataset.id = cat.id;
    card.innerHTML = `
      <span class="category-icon">${cat.icon || '📦'}</span>
      <div class="category-title">${cat.name}</div>
    `;
    card.addEventListener('click', () => {
      state.selectedCategoryId = cat.id;
      renderCategoryCards();
      audio.playFlip();
    });
    elements.categoriesGrid.appendChild(card);
  });
}

// --- 7. GAME ENGINE & ROLE ALLOCATION ---
function startNewGame() {
  if (state.players.length < 3) {
    alert("Please add at least 3 players to start!");
    return;
  }

  // 1. Pick Word Pair from selected category
  const allCategories = [...DEFAULT_WORD_PACKS, ...state.customPacks];
  const cat = allCategories.find(c => c.id === state.selectedCategoryId) || allCategories[0];
  const pair = cat.pairs[Math.floor(Math.random() * cat.pairs.length)];
  state.activeWordPair = { ...pair, categoryName: cat.name };

  // 2. Assign Imposter & Civilian roles randomly
  const shuffledPlayers = [...state.players].sort(() => 0.5 - Math.random());
  const maxAllowedImposters = Math.max(1, shuffledPlayers.length - 1);
  const actualImposterCount = Math.min(state.imposterCount, maxAllowedImposters);

  state.assignedRoles = shuffledPlayers.map((p, idx) => {
    const isImposter = idx < actualImposterCount;
    return {
      playerId: p.id,
      name: p.name,
      role: isImposter ? 'imposter' : 'civilian',
      wordOrHint: isImposter 
        ? (state.gameMode === 'clue' ? pair.hint : pair.alt) 
        : pair.secret
    };
  });

  // Shuffle display turn order
  state.turnOrder = [...state.assignedRoles].sort(() => 0.5 - Math.random());

  // Reset Reveal State
  state.revealIndex = 0;
  setupRevealCard();
  switchScreen('reveal');
  audio.playFlip();
}

function setupRevealCard() {
  const current = state.turnOrder[state.revealIndex];
  const total = state.turnOrder.length;

  elements.revealProgressText.textContent = `Player ${state.revealIndex + 1} of ${total}`;
  elements.revealProgressBar.style.width = `${((state.revealIndex + 1) / total) * 100}%`;

  elements.targetPlayerName.textContent = current.name;
  elements.passShield.classList.remove('hidden');
  elements.secretCard.classList.add('hidden');
}

function revealSecretCard() {
  audio.playFlip();
  const current = state.turnOrder[state.revealIndex];

  elements.passShield.classList.add('hidden');
  elements.secretCard.classList.remove('hidden');

  elements.cardCategoryName.textContent = state.activeWordPair.categoryName;

  if (current.role === 'civilian') {
    elements.roleBadge.textContent = '🛡️ CIVILIAN';
    elements.roleBadge.className = 'role-badge civilian';
    elements.cardLabelHeader.textContent = 'YOUR SECRET WORD:';
    elements.secretWordDisplay.textContent = current.wordOrHint.toUpperCase();
    elements.secretDetailNote.textContent = 'Give a 1-word or short clue related to this word when it is your turn!';
  } else {
    elements.roleBadge.textContent = '🕵️ IMPOSTER';
    elements.roleBadge.className = 'role-badge imposter';
    if (state.gameMode === 'clue') {
      elements.cardLabelHeader.textContent = 'SECRET CLUE HINT:';
      elements.secretWordDisplay.textContent = `"${current.wordOrHint}"`;
      elements.secretDetailNote.textContent = 'You do NOT have the secret word! Listen closely to others and bluff your way through!';
    } else {
      elements.cardLabelHeader.textContent = 'YOUR UNDERCOVER WORD:';
      elements.secretWordDisplay.textContent = current.wordOrHint.toUpperCase();
      elements.secretDetailNote.textContent = 'Your word is slightly different from the civilians! Try to guess theirs without getting caught!';
    }
  const isLastPlayer = state.revealIndex === state.turnOrder.length - 1;
  elements.hideSecretBtn.querySelector('span').textContent = isLastPlayer 
    ? '🙈 Finish Checking -> Go to Voting 🗳️' 
    : '🙈 Hide & Pass to Next Player';
}

function nextRevealStep() {
  audio.playFlip();
  state.revealIndex++;
  if (state.revealIndex < state.turnOrder.length) {
    setupRevealCard();
  } else {
    // Go directly to Voting after all players finish checking their secret words
    startVotingPhase();
  }
}

// --- 8. DISCUSSION & TIMER PHASE ---
function startDiscussionPhase() {
  switchScreen('discussion');

  // Render turn order
  elements.turnOrderList.innerHTML = '';
  state.turnOrder.forEach((p, i) => {
    const chip = document.createElement('div');
    chip.className = `turn-chip ${i === 0 ? 'current' : ''}`;
    chip.innerHTML = `<span class="num">#${i + 1}</span> <span>${p.name}</span>`;
    elements.turnOrderList.appendChild(chip);
  });

  // Setup Timer
  if (state.discussionTime > 0) {
    elements.timerContainer.classList.remove('hidden');
    elements.toggleTimerBtn.classList.remove('hidden');
    state.timerRemaining = state.discussionTime;
    state.timerPaused = false;
    elements.toggleTimerBtn.textContent = 'Pause Timer ⏸️';
    runTimer();
  } else {
    elements.timerContainer.classList.add('hidden');
    elements.toggleTimerBtn.classList.add('hidden');
  }
}

function runTimer() {
  clearInterval(state.timerInterval);
  updateTimerUI();

  state.timerInterval = setInterval(() => {
    if (state.timerPaused) return;

    state.timerRemaining--;
    updateTimerUI();

    if (state.timerRemaining <= 5 && state.timerRemaining > 0) {
      audio.playUrgentTick();
    } else if (state.timerRemaining > 5) {
      audio.playTick();
    }

    if (state.timerRemaining <= 0) {
      clearInterval(state.timerInterval);
      audio.playEliminate();
      startVotingPhase();
    }
  }, 1000);
}

function updateTimerUI() {
  elements.timerText.textContent = state.timerRemaining;
  const max = state.discussionTime;
  const pct = max > 0 ? (state.timerRemaining / max) : 0;
  const circumference = 276; // 2 * pi * 44
  elements.timerCircleProgress.style.strokeDashoffset = circumference * (1 - pct);

  if (state.timerRemaining <= 10) {
    elements.timerCircleProgress.style.stroke = 'var(--danger)';
  } else {
    elements.timerCircleProgress.style.stroke = 'var(--accent)';
  }
}

// --- 9. VOTING & ELIMINATION PHASE ---
function startVotingPhase() {
  clearInterval(state.timerInterval);
  state.selectedVotePlayerId = null;
  elements.confirmVoteBtn.disabled = true;

  elements.votingGrid.innerHTML = '';
  state.turnOrder.forEach(p => {
    const card = document.createElement('div');
    card.className = 'vote-card';
    card.dataset.id = p.playerId;
    card.innerHTML = `
      <span class="avatar-icon">👤</span>
      <div class="player-name">${p.name}</div>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('.vote-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.selectedVotePlayerId = p.playerId;
      elements.confirmVoteBtn.disabled = false;
      audio.playFlip();
    });

    elements.votingGrid.appendChild(card);
  });

  switchScreen('voting');
}

function confirmElimination() {
  if (!state.selectedVotePlayerId) return;

  const votedTarget = state.assignedRoles.find(r => r.playerId === state.selectedVotePlayerId);
  audio.playEliminate();

  if (votedTarget.role === 'imposter') {
    state.eliminatedImposter = votedTarget;
    // Show Imposter Last Chance Guess Modal!
    elements.eliminatedImposterName.textContent = votedTarget.name;
    elements.imposterGuessInput.value = '';
    elements.lastChanceModal.classList.remove('hidden');
  } else {
    // Civilian voted out -> Imposter Wins directly!
    state.imposterWins++;
    showGameOver(false, `${votedTarget.name} was a Civilian! The Imposter successfully tricked everyone!`);
  }
}

function handleImposterGuess() {
  const guess = elements.imposterGuessInput.value.trim().toLowerCase();
  const secret = state.activeWordPair.secret.trim().toLowerCase();

  elements.lastChanceModal.classList.add('hidden');

  if (guess && (guess === secret || secret.includes(guess) || guess.includes(secret))) {
    // Imposter guessed correctly!
    state.imposterWins++;
    audio.playVictory();
    showGameOver(false, `${state.eliminatedImposter.name} guessed the Civilians' secret word ("${state.activeWordPair.secret}")! Imposters win!`);
  } else {
    // Imposter failed guess -> Civilians Win!
    state.civilianWins++;
    audio.playVictory();
    showGameOver(true, `${state.eliminatedImposter.name} was eliminated and failed to guess the secret word! Civilians win!`);
  }
}

// --- 10. GAME OVER & RESULTS ---
function showGameOver(civiliansWon, subtitleText) {
  if (civiliansWon) {
    elements.victoryIcon.textContent = '🛡️';
    elements.victoryTitle.textContent = 'CIVILIANS WIN!';
    elements.victoryHeader.style.color = 'var(--secondary)';
    try { confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } }); } catch(e){}
  } else {
    elements.victoryIcon.textContent = '🕵️';
    elements.victoryTitle.textContent = 'IMPOSTER WINS!';
    elements.victoryHeader.style.color = 'var(--danger)';
  }

  elements.victorySubtitle.textContent = subtitleText;
  elements.summaryCivilianWord.textContent = state.activeWordPair.secret.toUpperCase();

  if (state.gameMode === 'clue') {
    elements.summaryImposterLabel.textContent = "Imposter's Clue Hint";
    elements.summaryImposterContent.textContent = `"${state.activeWordPair.hint}"`;
  } else {
    elements.summaryImposterLabel.textContent = "Undercover's Secret Word";
    elements.summaryImposterContent.textContent = state.activeWordPair.alt.toUpperCase();
  }

  // Render Role Table
  elements.rolesList.innerHTML = '';
  state.assignedRoles.forEach(r => {
    const row = document.createElement('div');
    row.className = 'role-row';
    const isImp = r.role === 'imposter';
    row.innerHTML = `
      <div>
        <strong>${r.name}</strong>
        <small style="display:block; color:var(--text-muted)">Word/Hint: ${r.wordOrHint}</small>
      </div>
      <span class="role-badge ${isImp ? 'imposter' : 'civilian'}">${isImp ? 'IMPOSTER 🕵️' : 'CIVILIAN 🛡️'}</span>
    `;
    elements.rolesList.appendChild(row);
  });

  // Render Session Scoreboard
  elements.scoreboardList.innerHTML = `
    <div class="score-card">
      <div class="score-num" style="color:var(--secondary)">${state.civilianWins}</div>
      <small>Civilian Wins</small>
    </div>
    <div class="score-card">
      <div class="score-num" style="color:var(--danger)">${state.imposterWins}</div>
      <small>Imposter Wins</small>
    </div>
  `;

  switchScreen('gameOver');
}

// --- 11. EVENT BINDINGS ---
function bindEvents() {
  // Sound & Rules
  elements.soundToggleBtn.addEventListener('click', () => {
    audio.enabled = !audio.enabled;
    elements.soundToggleBtn.querySelector('.sound-icon').textContent = audio.enabled ? '🔊' : '🔇';
  });

  elements.rulesBtn.addEventListener('click', () => {
    elements.rulesModal.classList.remove('hidden');
  });

  document.querySelectorAll('.close-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modalId = e.target.dataset.close;
      if (modalId) document.getElementById(modalId).classList.add('hidden');
    });
  });

  // Player Setup
  elements.addPlayerBtn.addEventListener('click', () => {
    addPlayer(elements.playerNameInput.value);
  });

  elements.playerNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addPlayer(elements.playerNameInput.value);
  });

  elements.playerList.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-chip')) {
      const idx = parseInt(e.target.dataset.idx);
      removePlayer(idx);
    }
  });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setPresetPlayers(parseInt(btn.dataset.count));
      audio.playFlip();
    });
  });

  // Mode Selection
  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.gameMode = card.dataset.mode;
      audio.playFlip();
    });
  });

  // Imposter Count Stepper Buttons
  const decBtn = document.getElementById('decImposterBtn');
  const incBtn = document.getElementById('incImposterBtn');

  if (decBtn) {
    decBtn.addEventListener('click', () => {
      if (state.imposterCount > 1) {
        state.imposterCount--;
        updateImposterStepperLimits();
        audio.playFlip();
      }
    });
  }

  if (incBtn) {
    incBtn.addEventListener('click', () => {
      const maxImposters = Math.max(1, Math.min(15, state.players.length - 1));
      if (state.imposterCount < maxImposters) {
        state.imposterCount++;
        updateImposterStepperLimits();
        audio.playFlip();
      } else {
        alert(`Maximum ${maxImposters} Imposters allowed for ${state.players.length} players.`);
      }
    });
  }

  // Timer Selection
  document.querySelectorAll('.timer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.timer-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.discussionTime = parseInt(btn.dataset.time);
      audio.playFlip();
    });
  });

  // Custom Pack Launcher
  elements.customCategoryBtn.addEventListener('click', () => {
    elements.customPackModal.classList.remove('hidden');
  });

  elements.customWordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const catName = document.getElementById('customCategoryInput').value.trim();
    const secret = document.getElementById('customSecretWordInput').value.trim();
    const hint = document.getElementById('customImposterHintInput').value.trim();

    if (catName && secret && hint) {
      const customId = `custom_${Date.now()}`;
      const newPack = {
        id: customId,
        name: catName,
        icon: "✨",
        pairs: [{ secret, hint, alt: hint }]
      };

      state.customPacks.push(newPack);
      try {
        localStorage.setItem('imposter_custom_packs', JSON.stringify(state.customPacks));
      } catch(err){}

      state.selectedCategoryId = customId;
      renderCategoryCards();
      elements.customPackModal.classList.add('hidden');
      elements.customWordForm.reset();
      audio.playVictory();
    }
  });

  // Flow Navigation Buttons & Card Click Handlers
  elements.startGameBtn.addEventListener('click', startNewGame);
  elements.revealSecretBtn.addEventListener('click', revealSecretCard);
  elements.hideSecretBtn.addEventListener('click', nextRevealStep);

  // Click anywhere on pass shield or secret card to toggle reveal/hide
  elements.passShield.addEventListener('click', (e) => {
    revealSecretCard();
  });

  elements.secretCard.addEventListener('click', (e) => {
    // Only proceed if not clicking a button inside directly to avoid double fire
    nextRevealStep();
  });

  elements.toggleTimerBtn.addEventListener('click', () => {
    state.timerPaused = !state.timerPaused;
    elements.toggleTimerBtn.textContent = state.timerPaused ? 'Resume Timer ▶️' : 'Pause Timer ⏸️';
  });

  elements.proceedToVoteBtn.addEventListener('click', startVotingPhase);
  elements.confirmVoteBtn.addEventListener('click', confirmElimination);

  elements.submitGuessBtn.addEventListener('click', handleImposterGuess);
  elements.imposterGuessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleImposterGuess();
  });

  elements.playAgainBtn.addEventListener('click', startNewGame);
  elements.backToLobbyBtn.addEventListener('click', () => switchScreen('lobby'));
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
