const scene = document.getElementById("scene");
const backdrop = document.getElementById("modal-backdrop");
const modalContent = document.getElementById("modal-content");

const state = {
  catPets: 0,
  catDone: false,
  cocoaDone: false,
  bookStep: 0,
  booksDone: false,
  chestDone: false
};

const bookSequence = ["moon", "heart", "flower"];

function openModal(content) {
  modalContent.innerHTML = content;
  backdrop.hidden = false;
}

function closeModal() {
  backdrop.hidden = true;
}

document.getElementById("close-modal").addEventListener("click", closeModal);

backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

/* ROOM INTERACTIONS */

scene.addEventListener("click", (event) => {
  const object = event.target.closest("[data-object]");

  if (!object || !scene.contains(object)) return;

  switch (object.dataset.object) {
    case "cat":
      showCat();
      break;
    case "cocoa":
      showCocoa();
      break;
    case "books":
      showBooks();
      break;
    case "chest":
      showChest();
      break;
  }
});

/* CAT */

function showCat() {
  if (state.catDone) {
    openModal(`
      <div class="modal-icon">🐱</div>
      <h2>Our Little Friend</h2>
      <p>The kitty is already very happy. It sends you another little purr!</p>
      <div class="love-note">
        "If I could, I'd be right there beside you, giving you the biggest hug. ❤️"
      </div>
      <button class="action-button" data-action="close">Aww! ❤️</button>
    `);
    return;
  }

  openModal(`
    <div class="modal-icon">🐱</div>
    <h2>A Sleepy Little Cat</h2>
    <p>This fluffy little friend seems to be waiting for some affection.</p>
    <p id="cat-progress">Pets: ${state.catPets} / 3</p>
    <button class="action-button" data-action="pet-cat">
      Pet the kitty ♡
    </button>
    <div class="feedback" id="cat-feedback"></div>
  `);
}

function petCat() {
  if (state.catDone) return;

  state.catPets++;

  if (state.catPets < 3) {
    const progress = document.getElementById("cat-progress");
    const feedback = document.getElementById("cat-feedback");

    progress.textContent = `Pets: ${state.catPets} / 3`;

    feedback.textContent = state.catPets === 1
      ? "Purr... that feels nice! 🥰"
      : "Prrrr... a little more, please!";

    return;
  }

  state.catDone = true;
  updateRoom();

  openModal(`
    <div class="modal-icon">🐱💌</div>
    <h2>A Message from the Kitty</h2>
    <div class="love-note">
      "My human asked me to remind you that you are loved more than all the fish in the world. And that's A LOT of fish! ❤️"
    </div>
    <p>The kitty also found a little clue.</p>
    <p><strong>The first number is 2.</strong></p>
    <button class="action-button" data-action="close">
      Thank you, kitty! ❤️
    </button>
  `);
}

/* COCOA */

function showCocoa() {
  if (state.cocoaDone) {
    openModal(`
      <div class="modal-icon">☕</div>
      <h2>A Little Warmth</h2>
      <div class="love-note">
        "I wish I could sit beside you, share this cocoa and steal a few kisses. You deserve all the warmth and comfort in the world. 💋❤️"
      </div>
      <button class="action-button" data-action="close">
        A little kiss! 💋
      </button>
    `);
    return;
  }

  state.cocoaDone = true;
  updateRoom();

  openModal(`
    <div class="modal-icon">☕💌</div>
    <h2>A Warm Little Surprise</h2>
    <p>You pick up the warm mug. There's a tiny folded note underneath it!</p>
    <div class="love-note">
      "Hey, my princess. Take a little break, wrap yourself in a blanket and enjoy something warm.

      You don't have to solve everything today. I'm sending you the biggest hug and a thousand kisses. ❤️"
    </div>
    <p>There's also a little number written on the back.</p>
    <p><strong>The second number is 1.</strong></p>
    <button class="action-button" data-action="close">
      Thank you, my love ❤️
    </button>
  `);
}

/* CABINET PUZZLE */

function showBooks() {
  if (state.booksDone) {
    openModal(`
      <div class="modal-icon">📚</div>
      <h2>The Secret Cabinet</h2>
      <div class="love-note">
        "Every story is better when I imagine you in it. And my favorite story is the one we're writing together. ❤️"
      </div>
      <button class="action-button" data-action="close">
        I love this story! ❤️
      </button>
    `);
    return;
  }

  state.bookStep = 0;
  renderBooks();
}

function renderBooks() {
  const symbols = [
    { id: "moon", label: "🌙 Moon" },
    { id: "heart", label: "❤️ Heart" },
    { id: "flower", label: "🌸 Flower" },
    { id: "star", label: "⭐ Star" }
  ];

  openModal(`
    <div class="modal-icon">📚</div>
    <h2>The Secret Cabinet</h2>
    <p>A little puzzle is hidden among these books.</p>
    <div class="love-note">
      "First comes the night sky, then comes love, and finally a little flower blooms."
    </div>
    <p><strong>Choose the symbols in the correct order!</strong></p>
    <p>Correct choices: ${state.bookStep} / 3</p>
    <div class="choice-list">
      ${symbols.map(item => `
        <button class="choice-button"
          data-action="book-choice"
          data-value="${item.id}">
          ${item.label}
        </button>
      `).join("")}
    </div>
    <div class="feedback" id="books-feedback"></div>
  `);
}

function chooseBook(symbol) {
  if (symbol === bookSequence[state.bookStep]) {
    state.bookStep++;

    if (state.bookStep === 3) {
      state.booksDone = true;
      updateRoom();

      openModal(`
        <div class="modal-icon">📖💗</div>
        <h2>You Found It!</h2>
        <p>The books move aside and reveal a tiny hidden note.</p>
        <div class="love-note">
          "If I could give you one thing in life, I'd give you the ability to see yourself through my eyes. Then you'd know how special you are to me. ❤️"
        </div>
        <p><strong>The last number is 3.</strong></p>
        <button class="action-button" data-action="close">
          Keep this note ❤️
        </button>
      `);
    } else {
      renderBooks();
    }
  } else {
    const feedback = document.getElementById("books-feedback");
    if (feedback) {
      feedback.textContent = "Not quite! Read the little poem again. 🥰";
    }
  }
}

/* CHEST */

function showChest() {
  if (state.chestDone) {
    showFinalLetter();
    return;
  }

  if (!state.catDone || !state.cocoaDone || !state.booksDone) {
    openModal(`
      <div class="modal-icon">🎁</div>
      <h2>A Little Locked Chest</h2>
      <p>It seems to need a three-digit code.</p>
      <div class="love-note">
        Find the three little clues hidden around the room. The chest can wait for you. ❤️
      </div>
      <button class="action-button" data-action="close">
        I'll be back!
      </button>
    `);
    return;
  }

  openModal(`
    <div class="modal-icon">🔐</div>
    <h2>Open the Little Chest</h2>
    <p>You found all three clues! Put the numbers together in the order you discovered them.</p>
    <input class="code-input" id="chest-code"
      type="text" inputmode="numeric" maxlength="3"
      placeholder="•••" autocomplete="off"
      aria-label="Three digit code">
    <div class="feedback" id="chest-feedback"></div>
    <button class="action-button" data-action="check-code">
      Unlock ❤️
    </button>
  `);
}

function checkCode() {
  const input = document.getElementById("chest-code");
  const feedback = document.getElementById("chest-feedback");

  if (!input || !feedback) return;

  if (input.value.trim() === "213") {
    state.chestDone = true;
    updateRoom();

    openModal(`
      <div class="modal-icon">🎁✨</div>
      <h2>You Did It, Princess!</h2>
      <p>The little chest opens...</p>
      <div class="love-note">
        There's one last letter waiting for you. ❤️
      </div>
      <button class="action-button" data-action="final-letter">
        Open my letter 💌
      </button>
    `);
  } else {
    feedback.textContent =
      "Not quite! Remember the order of your clues. ❤️";
  }
}

/* FINAL LETTER */

function showFinalLetter() {
  openModal(`
    <div class="modal-icon">💌</div>
    <h2>One Last Letter</h2>
    <div class="love-note">
      My sweetest Evie,

      I know that sometimes everything feels like too much. There are days when you're tired, worried, or simply don't have the energy to do anything.

      But I want you to remember something: you don't have to be productive, successful or cheerful all the time to deserve love.

      You don't need to prove anything to me. You don't need to be perfect. You can have bad days, you can rest, you can take your time.

      I'm proud of you, and I believe in you. But even on the days when you don't believe in yourself, I'll still be here, cheering for you and loving you.

      If I were there right now, I'd pull you into my arms, give you a warm cup of cocoa and cover your face with kisses.

      Take a deep breath, my princess. One little step at a time.

      I love you, always. ❤️

      Your silly Russian boy 💋
    </div>
    <p>And remember: you are never alone. ❤️</p>
    <button class="action-button" data-action="close">
      Sending you a big hug! 🫂
    </button>
  `);
}

/* PROGRESS */

function updateRoom() {
  const completed = [
    state.catDone,
    state.cocoaDone,
    state.booksDone,
    state.chestDone
  ].filter(Boolean).length;

  document.getElementById("progress-count").textContent =
    `${completed} / 4 discovered`;

  document.getElementById("progress-fill").style.width =
    `${completed * 25}%`;

  document.getElementById("progress-note").textContent =
    completed === 4
      ? "You found every little surprise. You're so loved! ❤️"
      : "Take your time, princess. There's no rush. ❤️";
}

/* MODAL ACTIONS */

modalContent.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  switch (action) {
    case "close":
      closeModal();
      break;
    case "pet-cat":
      petCat();
      break;
    case "book-choice":
      chooseBook(value);
      break;
    case "check-code":
      checkCode();
      break;
    case "final-letter":
      showFinalLetter();
      break;
  }
});

modalContent.addEventListener("keydown", (event) => {
  if (event.key === "Enter" &&
      event.target.id === "chest-code") {
    checkCode();
  }
});

updateRoom();
