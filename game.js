const state = {
  catDone: false,
  cocoaDone: false,
  booksDone: false,
  chestDone: false,
  catPets: 0,
  cocoaStep: 0,
  bookStep: 0
};

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function openModal(title, content) {
  modalTitle.textContent = title;
  modalContent.innerHTML = content;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function updateProgress() {
  const completed = [
    state.catDone,
    state.cocoaDone,
    state.booksDone,
    state.chestDone
  ].filter(Boolean).length;

  progressText.textContent = `Little discoveries: ${completed} / 4`;
  progressFill.style.width = `${completed * 25}%`;
}

function showCat() {
  if (state.catDone) {
    openModal(
      "Your little friend",
      `<p>The sleepy kitty is already very happy. 🐾</p>
       <p class="small-note">And there's a little secret hidden in its paws: your first number is <b>2</b>.</p>`
    );
    return;
  }

  openModal(
    "A sleepy little friend",
    `<p>A tiny, fluffy cat is resting on the bed.</p>
     <p>It looks like it could use some gentle pets. ❤️</p>
     <p class="small-note">Tap the button three times to make this kitty happy.</p>
     <button class="action-button" data-action="pet-cat">Pet the kitty ♡</button>
     <p id="catCounter" class="small-note">Pets: ${state.catPets} / 3</p>`
  );
}

function petCat() {
  state.catPets++;

  if (state.catPets >= 3) {
    state.catDone = true;
    updateProgress();

    openModal(
      "Purr-fect! ♡",
      `<p>The kitty is now happily purring.</p>
       <p>It seems to have left a tiny note just for you...</p>
       <p><b>Your first number is 2.</b></p>
       <p class="small-note">Keep it safe, little princess. 💗</p>
       <button class="action-button" data-action="close">Thank you, kitty!</button>`
    );
  } else {
    const counter = document.getElementById("catCounter");
    if (counter) counter.textContent = `Pets: ${state.catPets} / 3`;
  }
}

function showCocoa() {
  if (state.cocoaDone) {
    openModal(
      "A warm cup of cocoa",
      `<p>Your cocoa is ready! A little sweetness for a lovely girl. ☕</p>
       <p class="small-note">Your second number is <b>1</b>.</p>`
    );
    return;
  }

  renderCocoa();
}

function renderCocoa() {
  const steps = [
    {
      text: "First, what should we pour into the cup?",
      options: ["Milk", "Ice", "Orange juice"],
      correct: "Milk"
    },
    {
      text: "Now, let's add the chocolatey goodness!",
      options: ["Pepper", "Cocoa powder", "Salt"],
      correct: "Cocoa powder"
    },
    {
      text: "And one final touch?",
      options: ["Marshmallows", "Pickles", "Mustard"],
      correct: "Marshmallows"
    }
  ];

  const step = steps[state.cocoaStep];

  openModal(
    "Let's make some cocoa!",
    `<p>${step.text}</p>
     ${step.options.map(option =>
       `<button class="choice-button" data-action="cocoa-choice" data-value="${option}">
          ${option}
        </button>`
     ).join("")}
     <p class="small-note">No worries if you choose the wrong ingredient. Try again! ♡</p>`
  );
}

function chooseCocoa(choice) {
  const correctAnswers = ["Milk", "Cocoa powder", "Marshmallows"];

  if (choice === correctAnswers[state.cocoaStep]) {
    state.cocoaStep++;

    if (state.cocoaStep >= correctAnswers.length) {
      state.cocoaDone = true;
      updateProgress();

      openModal(
        "Perfectly cozy! ☕",
        `<p>You made a delicious cup of hot cocoa!</p>
         <p>There's a tiny heart-shaped marshmallow floating on top.</p>
         <p><b>Your second number is 1.</b></p>
         <p class="small-note">I wish I could share this cup with you. ❤️</p>`
      );
    } else {
      renderCocoa();
    }
  } else {
    openModal(
      "Hmm, not quite!",
      `<p>That ingredient doesn't seem right for our cocoa.</p>
       <p>Let's try again, sweetheart. 💗</p>
       <button class="action-button" data-action="cocoa-retry">Try again</button>`
    );
  }
}

function showBooks() {
  if (state.booksDone) {
    openModal(
      "A little book secret",
      `<p>You already solved the bookshelf mystery!</p>
       <p class="small-note">Your third number is <b>3</b>.</p>`
    );
    return;
  }

  renderBooks();
}

function renderBooks() {
  const questions = [
    {
      text: "I can be given, shared and kept. I can make two people feel closer, even when they are far apart. What am I?",
      options: ["A secret", "A heart", "A book"],
      correct: "A heart"
    }
  ];

  const question = questions[state.bookStep];

  openModal(
    "The bookshelf mystery",
    `<p>${question.text}</p>
     ${question.options.map(option =>
       `<button class="choice-button" data-action="book-choice" data-value="${option}">
          ${option}
        </button>`
     ).join("")}
     <p class="small-note">Take your time. There's no rush. ♡</p>`
  );
}

function chooseBook(choice) {
  if (choice === "A heart") {
    state.booksDone = true;
    updateProgress();

    openModal(
      "You found it! ❤️",
      `<p>Some things are worth more than all the books in the world.</p>
       <p>And here's the last number you need...</p>
       <p><b>Your third number is 3.</b></p>
       <p class="small-note">Three little numbers, one little secret. 💗</p>`
    );
  } else {
    openModal(
      "Not quite!",
      `<p>Think about something that connects two people, even when they're far away.</p>
       <button class="action-button" data-action="books-retry">Try again</button>`
    );
  }
}

function showChest() {
  if (!state.catDone || !state.cocoaDone || !state.booksDone) {
    openModal(
      "A little locked chest",
      `<p>The chest is locked with a three-digit code.</p>
       <p>Maybe the kitty, the cocoa and the bookshelf have left you some clues?</p>
       <p class="small-note">Explore the room and collect all three numbers first. ♡</p>`
    );
    return;
  }

  if (state.chestDone) {
    showFinalLetter();
    return;
  }

  openModal(
    "The little treasure chest",
    `<p>You found all three numbers!</p>
     <p>Put them together in the right order to open the chest.</p>
     <p class="small-note">A little hint: Cat → Cocoa → Books</p>
     <input class="code-input" id="codeInput" type="text"
       inputmode="numeric" maxlength="3" placeholder="•••"
       aria-label="Three digit code">
     <button class="action-button" data-action="check-code">Unlock ♡</button>
     <p id="codeMessage" class="small-note"></p>`
  );
}

function checkCode() {
  const input = document.getElementById("codeInput");
  const message = document.getElementById("codeMessage");

  if (!input) return;

  if (input.value.trim() === "213") {
    state.chestDone = true;
    updateProgress();

    openModal(
      "Click! It's open! ✨",
      `<p>Inside the chest, you find a little letter...</p>
       <p>It has your name written on it.</p>
       <button class="action-button" data-action="final-letter">Open your letter ❤️</button>`
    );
  } else {
    message.textContent = "Not quite! The clues are still there to help you. ♡";
  }
}

function showFinalLetter() {
  openModal(
    "A letter just for you",
    `<div class="letter">
      <p><b>My sweetest Evie,</b></p>

      <p>I know that sometimes everything feels like too much.
      There are days when you're tired, worried, or simply don't
      have the energy to do anything.</p>

      <p>But I want you to remember something: you don't have to be
      productive, successful or cheerful all the time to deserve love.</p>

      <p>You don't need to prove anything to me. You don't need to be
      perfect. You can have bad days, you can rest, you can take your time.</p>

      <p>I'm proud of you, and I believe in you. But even on the days
      when you don't believe in yourself, I'll still be here, cheering
      for you and loving you.</p>

      <p>If I were there right now, I'd pull you into my arms,
      give you a warm cup of cocoa and cover your face with kisses.</p>

      <p>Take a deep breath, my princess. One little step at a time.</p>

      <p><b>I love you, always. ❤️</b></p>

      <p>Your silly Russian boy 💋</p>
    </div>
    <button class="action-button" data-action="close">A big hug for you ❤️</button>`
  );
}

// One click handler for all modal buttons.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "pet-cat") petCat();
  if (action === "cocoa-choice") chooseCocoa(button.dataset.value);
  if (action === "cocoa-retry") renderCocoa();
  if (action === "book-choice") chooseBook(button.dataset.value);
  if (action === "books-retry") renderBooks();
  if (action === "check-code") checkCode();
  if (action === "final-letter") showFinalLetter();
  if (action === "close") closeModal();
});

// Click directly on the illustrated objects.
document.querySelector(".room").addEventListener("click", (event) => {
  const object = event.target.closest("[data-object]");
  if (!object) return;

  const actions = {
    cat: showCat,
    cocoa: showCocoa,
    books: showBooks,
    chest: showChest
  };

  actions[object.dataset.object]?.();
});

// Keyboard support for the room objects.
document.querySelectorAll(".hotspot").forEach((object) => {
  object.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      object.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
});

updateProgress();
