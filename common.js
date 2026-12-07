/* משפטים שהמשחק אומר. אפשר להקליט גם אותם בדף הניהול */
const PHRASES = {
  praise: ["כל הכבוד!", "מעולה!", "אלופה!", "מדהים!", "יפה מאוד!", "וואו!", "נהדר!", "מושלם!"],
  streak: "וואו! איזה רצף!",
  tryAgain: "כמעט! הקשיבי ונסי שוב",
  phase1: "מקשיבים וקוראים יחד!",
  phase2: "עכשיו את קוראת!",
  phase3: "עכשיו את כותבת!",
  res3: "מושלם! שליטה מלאה!",
  res2: "מצוין! עוד קצת ותגיעי לשלושה כוכבים",
  res1: "עברת את השלב! רוצה לנסות להשיג עוד כוכבים?",
  res0: "כמעט! ננסה שוב?"
};
function allPhrases() {
  return PHRASES.praise.concat([PHRASES.streak, PHRASES.tryAgain, PHRASES.phase1, PHRASES.phase2, PHRASES.phase3,
    PHRASES.res3, PHRASES.res2, PHRASES.res1, PHRASES.res0]);
}
const WORDS_PER_LEVEL = 3;   // מספר המילים בכל בועה (שלב)
function allWords() { const a = []; WORD_LISTS.forEach(l => l.words.forEach(w => { if (!a.includes(w)) a.push(w); })); return a; }
/* כל רשימה מתחלקת לשלבים של 3 מילים. לכל שלב יש מזהה קבוע, כדי שההתקדמות תישמר גם כשמוסיפים רשימות */
/* גדלי השלבים: 3 מילים, בלי שלב של מילה אחת בודדת (למשל 10 מילים = 3,3,2,2) */
function levelSizes(n) {
  const P = WORDS_PER_LEVEL, q = Math.floor(n / P), r = n % P, out = [];
  if (r === 1 && q >= 1 && P === 3) { for (let i = 0; i < q - 1; i++) out.push(P); out.push(2, 2); }
  else { for (let i = 0; i < q; i++) out.push(P); if (r) out.push(r); }
  return out;
}
function buildLevels() {
  const L = [];
  WORD_LISTS.forEach((lst, li) => {
    levelSizes(lst.words.length).reduce((from, size, k) => {
      L.push({ id: lst.id + "." + k, list: li, k, from, words: lst.words.slice(from, from + size) });
      return from + size;
    }, 0);
  });
  return L;
}
/* שם קובץ ההקלטה לכל מילה/משפט (באנגלית, כדי שיעבוד בכל מקום) */
function audioKey(text) {
  const s = String(text).replace(/[֑-ׇ]/g, "").replace(/[^א-ת0-9a-zA-Z ]/g, "").replace(/\s+/g, " ").trim();
  let h = 5381;
  for (const ch of s) h = ((h * 33) ^ ch.codePointAt(0)) >>> 0;
  return "a" + h.toString(16);
}
