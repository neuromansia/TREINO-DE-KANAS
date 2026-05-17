const hiragana = [
  { kana: "あ", romaji: "a" },
  { kana: "い", romaji: "i" },
  { kana: "う", romaji: "u" },
  { kana: "え", romaji: "e" },
  { kana: "お", romaji: "o" },

  // K
  { kana: "か", romaji: "ka" },
  { kana: "き", romaji: "ki" },
  { kana: "く", romaji: "ku" },
  { kana: "け", romaji: "ke" },
  { kana: "こ", romaji: "ko" },

  // S
  { kana: "さ", romaji: "sa" },
  { kana: "し", romaji: "shi" },
  { kana: "す", romaji: "su" },
  { kana: "せ", romaji: "se" },
  { kana: "そ", romaji: "so" },

  // T
  { kana: "た", romaji: "ta" },
  { kana: "ち", romaji: "chi" },
  { kana: "つ", romaji: "tsu" },
  { kana: "て", romaji: "te" },
  { kana: "と", romaji: "to" },

  // N
  { kana: "な", romaji: "na" },
  { kana: "に", romaji: "ni" },
  { kana: "ぬ", romaji: "nu" },
  { kana: "ね", romaji: "ne" },
  { kana: "の", romaji: "no" },

  // H
  { kana: "は", romaji: "ha" },
  { kana: "ひ", romaji: "hi" },
  { kana: "ふ", romaji: "fu" },
  { kana: "へ", romaji: "he" },
  { kana: "ほ", romaji: "ho" },

  // M
  { kana: "ま", romaji: "ma" },
  { kana: "み", romaji: "mi" },
  { kana: "む", romaji: "mu" },
  { kana: "め", romaji: "me" },
  { kana: "も", romaji: "mo" },

  // Y
  { kana: "や", romaji: "ya" },
  { kana: "ゆ", romaji: "yu" },
  { kana: "よ", romaji: "yo" },

  // R
  { kana: "ら", romaji: "ra" },
  { kana: "り", romaji: "ri" },
  { kana: "る", romaji: "ru" },
  { kana: "れ", romaji: "re" },
  { kana: "ろ", romaji: "ro" },

  // W
  { kana: "わ", romaji: "wa" },
  { kana: "を", romaji: "wo" },

  // N
  { kana: "ん", romaji: "n" },

  // G
  { kana: "が", romaji: "ga" },
  { kana: "ぎ", romaji: "gi" },
  { kana: "ぐ", romaji: "gu" },
  { kana: "げ", romaji: "ge" },
  { kana: "ご", romaji: "go" },

  // Z
  { kana: "ざ", romaji: "za" },
  { kana: "じ", romaji: "ji" },
  { kana: "ず", romaji: "zu" },
  { kana: "ぜ", romaji: "ze" },
  { kana: "ぞ", romaji: "zo" },

  // D
  { kana: "だ", romaji: "da" },
  { kana: "ぢ", romaji: "ji" },
  { kana: "づ", romaji: "zu"},
  { kana: "で", romaji: "de" },
  { kana: "ど", romaji: "do" },

  // B
  { kana: "ば", romaji: "ba" },
  { kana: "び", romaji: "bi" },
  { kana: "ぶ", romaji: "bu" },
  { kana: "べ", romaji: "be" },
  { kana: "ぼ", romaji: "bo" },

  // P
  { kana: "ぱ", romaji: "pa" },
  { kana: "ぴ", romaji: "pi" },
  { kana: "ぷ", romaji: "pu" },
  { kana: "ぺ", romaji: "pe" },
  { kana: "ぽ", romaji: "po" }
];

const katakana = [
  { kana: "ア", romaji: "a" },
  { kana: "イ", romaji: "i" },
  { kana: "ウ", romaji: "u" },
  { kana: "エ", romaji: "e" },
  { kana: "オ", romaji: "o" },

  // K
  { kana: "カ", romaji: "ka" },
  { kana: "キ", romaji: "ki" },
  { kana: "ク", romaji: "ku" },
  { kana: "ケ", romaji: "ke" },
  { kana: "コ", romaji: "ko" },

  // S
  { kana: "サ", romaji: "sa" },
  { kana: "シ", romaji: "shi" },
  { kana: "ス", romaji: "su" },
  { kana: "セ", romaji: "se" },
  { kana: "ソ", romaji: "so" },

  // T
  { kana: "タ", romaji: "ta" },
  { kana: "チ", romaji: "chi" },
  { kana: "ツ", romaji: "tsu" },
  { kana: "テ", romaji: "te" },
  { kana: "ト", romaji: "to" },

  // N
  { kana: "ナ", romaji: "na" },
  { kana: "ニ", romaji: "ni" },
  { kana: "ヌ", romaji: "nu" },
  { kana: "ネ", romaji: "ne" },
  { kana: "ノ", romaji: "no" },

  // H
  { kana: "ハ", romaji: "ha" },
  { kana: "ヒ", romaji: "hi" },
  { kana: "フ", romaji: "fu" },
  { kana: "ヘ", romaji: "he" },
  { kana: "ホ", romaji: "ho" },

  // M
  { kana: "マ", romaji: "ma" },
  { kana: "ミ", romaji: "mi" },
  { kana: "ム", romaji: "mu" },
  { kana: "メ", romaji: "me" },
  { kana: "モ", romaji: "mo" },

  // Y
  { kana: "ヤ", romaji: "ya" },
  { kana: "ユ", romaji: "yu" },
  { kana: "ヨ", romaji: "yo" },

  // R
  { kana: "ラ", romaji: "ra" },
  { kana: "リ", romaji: "ri" },
  { kana: "ル", romaji: "ru" },
  { kana: "レ", romaji: "re" },
  { kana: "ロ", romaji: "ro" },

  // W
  { kana: "ワ", romaji: "wa" },
  { kana: "ヲ", romaji: "wo" },

  // N
  { kana: "ン", romaji: "n" },

  // G
  { kana: "ガ", romaji: "ga" },
  { kana: "ギ", romaji: "gi" },
  { kana: "グ", romaji: "gu" },
  { kana: "ゲ", romaji: "ge" },
  { kana: "ゴ", romaji: "go" },

  // Z
  { kana: "ザ", romaji: "za" },
  { kana: "ジ", romaji: "ji" },
  { kana: "ズ", romaji: "zu" },
  { kana: "ゼ", romaji: "ze" },
  { kana: "ゾ", romaji: "zo" },

  // D
  { kana: "ダ", romaji: "da" },
  { kana: "ヂ", romaji: "ji" },
  { kana: "ヅ", romaji: "zu" },
  { kana: "デ", romaji: "de" },
  { kana: "ド", romaji: "do" },

  // B
  { kana: "バ", romaji: "ba" },
  { kana: "ビ", romaji: "bi" },
  { kana: "ブ", romaji: "bu" },
  { kana: "ベ", romaji: "be" },
  { kana: "ボ", romaji: "bo" },

  // P
  { kana: "パ", romaji: "pa" },
  { kana: "ピ", romaji: "pi" },
  { kana: "プ", romaji: "pu" },
  { kana: "ペ", romaji: "pe" },
  { kana: "ポ", romaji: "po" }
];

let currentMode = hiragana;
let currentKana = null;

let correct = 0;
let total = 0;

const characterEl = document.getElementById("character");
const inputEl = document.getElementById("answerInput");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const answerBoxEl = document.getElementById("answerBox");

const checkBtn = document.getElementById("checkBtn");
const showAnswerBtn = document.getElementById("showAnswerBtn");

const hiraganaBtn = document.getElementById("hiraganaBtn");
const katakanaBtn = document.getElementById("katakanaBtn");

function updateScore(){
  scoreEl.textContent = `${correct}/${total}`;
}

function randomKana(){
  const random =
    currentMode[Math.floor(Math.random() * currentMode.length)];

  currentKana = random;

  characterEl.textContent = random.kana;

  inputEl.value = "";
  feedbackEl.textContent = "";
  answerBoxEl.textContent = "";

  inputEl.focus();
}

function checkAnswer(){
  const answer = inputEl.value.trim().toLowerCase();

  if(answer === "") return;

  total++;

  if(answer === currentKana.romaji){
    correct++;

    feedbackEl.textContent = "✅ Correto!";
    feedbackEl.style.color = "#22c55e";

    updateScore();

    setTimeout(() => {
      randomKana();
    }, 500);

  }else{
    feedbackEl.textContent = "❌ Errado! Tente novamente.";
    feedbackEl.style.color = "#ef4444";

    updateScore();
  }
}

checkBtn.addEventListener("click", checkAnswer);

inputEl.addEventListener("keydown", (e) => {
  if(e.key === "Enter"){
    checkAnswer();
  }
});

showAnswerBtn.addEventListener("click", () => {
  answerBoxEl.textContent =
    `Resposta: ${currentKana.romaji}`;
});

hiraganaBtn.addEventListener("click", () => {
  currentMode = hiragana;

  hiraganaBtn.classList.add("active");
  katakanaBtn.classList.remove("active");

  randomKana();
});

katakanaBtn.addEventListener("click", () => {
  currentMode = katakana;

  katakanaBtn.classList.add("active");
  hiraganaBtn.classList.remove("active");

  randomKana();
});

randomKana();
updateScore();