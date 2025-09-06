let words = ["kue", "lilin", "hadiah", "bahagia", "cinta", "senyum"];
let selectedWord = words[Math.floor(Math.random() * words.length)];
let displayWord = "_ ".repeat(selectedWord.length);

document.getElementById("word").innerText = displayWord;

function startGame() {
  document.getElementById("game-area").classList.remove("hidden");
}

function checkGuess() {
  let guess = document.getElementById("guess").value.toLowerCase();
  let message = document.getElementById("message");

  if (guess === selectedWord) {
    message.innerText = "🎉 Benar! Selamat kamu berhasil menebak kata ulang tahun!";
    message.style.color = "green";
  } else {
    message.innerText = "❌ Salah, coba lagi!";
    message.style.color = "red";
  }

  document.getElementById("guess").value = "";
}