// Mini GNP demo: guess the computer's secret 4-digit number.
// Feedback: digits correct AND in the right position, plus digits
// correct but in the wrong position (counted without double-counting).
(function () {
  var form = document.querySelector("#gnp-form");
  if (!form) return;
  var input = document.querySelector("#gnp-guess");
  var feedback = document.querySelector("#gnp-feedback");
  var history = document.querySelector("#gnp-history");
  var newBtn = document.querySelector("#gnp-new");
  var secret = "";
  var guesses = 0;
  var won = false;

  function newSecret() {
    var digits = "";
    for (var i = 0; i < 4; i++) {
      digits += Math.floor(Math.random() * 10);
    }
    return digits;
  }

  function score(guess, secretDigits) {
    var exact = 0;
    var guessLeft = {};
    var secretLeft = {};
    for (var i = 0; i < 4; i++) {
      if (guess[i] === secretDigits[i]) {
        exact++;
      } else {
        guessLeft[guess[i]] = (guessLeft[guess[i]] || 0) + 1;
        secretLeft[secretDigits[i]] = (secretLeft[secretDigits[i]] || 0) + 1;
      }
    }
    var misplaced = 0;
    for (var digit in guessLeft) {
      misplaced += Math.min(guessLeft[digit], secretLeft[digit] || 0);
    }
    return { exact: exact, misplaced: misplaced };
  }

  function start() {
    secret = newSecret();
    guesses = 0;
    won = false;
    history.innerHTML = "";
    input.value = "";
    input.disabled = false;
    feedback.textContent = "Make your first guess.";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (won) return;
    var guess = input.value.trim();
    if (!/^[0-9]{4}$/.test(guess)) {
      feedback.textContent = "Enter exactly 4 digits, for example 1234.";
      input.focus();
      return;
    }
    guesses++;
    var result = score(guess, secret);
    var item = document.createElement("li");
    if (result.exact === 4) {
      won = true;
      item.textContent = guess + " — cracked it!";
      feedback.textContent =
        "You cracked it in " + guesses + (guesses === 1 ? " guess" : " guesses") +
        "! The secret was " + secret + ". Play the full game at gnpapp.vercel.app, or start a new game.";
      input.disabled = true;
    } else {
      item.textContent =
        guess + " — " + result.exact + " in the right position, " +
        result.misplaced + " correct but in the wrong position.";
      feedback.textContent =
        "Guess " + guesses + ": " + result.exact + " in the right position, " +
        result.misplaced + " correct but in the wrong position. Try again.";
    }
    history.appendChild(item);
    input.value = "";
    if (!won) input.focus();
  });

  if (newBtn) newBtn.addEventListener("click", function () {
    start();
    input.focus();
  });

  start();
})();
