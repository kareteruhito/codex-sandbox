const greeting = document.getElementById("greeting");
const english = greeting.textContent;

document.getElementById("toggle").addEventListener("click", () => {
  const showJapanese = greeting.lang === "en";
  greeting.lang = showJapanese ? "ja" : "en";
  greeting.textContent = showJapanese ? "こんにちは、世界！" : english;
});
