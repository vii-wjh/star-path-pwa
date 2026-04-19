const prompts = [
  "今天不要再等感覺完全穩定，先做一個能累積的動作。",
  "你不是來證明自己有沒有價值，你是來把價值做成作品。",
  "把情緒當訊號，不要把情緒當方向盤。",
  "今天選一個主題，寫下你真正相信的三句話。",
  "先向外表達，再回頭修正，不要把完美當成拖延的偽裝。",
  "把敏感變成觀察，把觀察變成文字，把文字變成你的路。",
  "你的人生不是停在理解自己，而是建立自己的位置。",
  "現在最重要的不是更安全，而是更清楚。"
];

const summaryText = document.querySelector("#summaryText");
const promptText = document.querySelector("#promptText");
const randomPromptButton = document.querySelector("#randomPromptButton");
const copySummaryButton = document.querySelector("#copySummaryButton");
const notesInput = document.querySelector("#notesInput");
const clearNotesButton = document.querySelector("#clearNotesButton");

const NOTES_KEY = "star-path-notes";
const PROMPT_KEY = "star-path-last-prompt";
const DATE_KEY = "star-path-last-prompt-date";

function pickPrompt() {
  const prompt = prompts[Math.floor(Math.random() * prompts.length)];
  promptText.textContent = prompt;
  localStorage.setItem(PROMPT_KEY, prompt);
  localStorage.setItem(DATE_KEY, new Date().toISOString().slice(0, 10));
}

function restorePrompt() {
  const savedPrompt = localStorage.getItem(PROMPT_KEY);
  const savedDate = localStorage.getItem(DATE_KEY);
  const today = new Date().toISOString().slice(0, 10);

  if (savedPrompt && savedDate === today) {
    promptText.textContent = savedPrompt;
    return;
  }

  pickPrompt();
}

function restoreNotes() {
  notesInput.value = localStorage.getItem(NOTES_KEY) || "";
}

function debounce(fn, wait) {
  let timeoutId;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => fn(...args), wait);
  };
}

const saveNotes = debounce((value) => {
  localStorage.setItem(NOTES_KEY, value);
}, 180);

randomPromptButton.addEventListener("click", pickPrompt);

copySummaryButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summaryText.textContent.trim());
    copySummaryButton.textContent = "已複製";
    window.setTimeout(() => {
      copySummaryButton.textContent = "複製一句總結";
    }, 1400);
  } catch {
    copySummaryButton.textContent = "複製失敗";
    window.setTimeout(() => {
      copySummaryButton.textContent = "複製一句總結";
    }, 1400);
  }
});

notesInput.addEventListener("input", (event) => {
  saveNotes(event.target.value);
});

clearNotesButton.addEventListener("click", () => {
  notesInput.value = "";
  localStorage.removeItem(NOTES_KEY);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

restorePrompt();
restoreNotes();
