export function normalizeArabic(text) {
  if (!text || typeof text !== 'string') return '';
  let str = text.trim().toLowerCase();
  str = str.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  str = str.replace(/[أإآٱ]/g, 'ا');
  str = str.replace(/[ؤ]/g, 'و');
  str = str.replace(/[ئ]/g, 'ي');
  str = str.replace(/ة/g, 'ه');
  str = str.replace(/ى/g, 'ي');
  str = str.replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ');
  str = str.replace(/\s+/g, ' ').trim();
  str = str
    .split(' ')
    .map((word) => (word.length > 3 && word.startsWith('ال') ? word.slice(2) : word))
    .join(' ');
  return str.trim();
}

export function matchAnswer(userInput, questionObj) {
  const normInput = normalizeArabic(userInput);
  if (!normInput || normInput.length < 2) {
    return { isCorrect: false, canonicalAnswer: null };
  }

  for (const entry of questionObj.acceptedAnswers) {
    const candidates = [entry.canonical, ...(entry.aliases || [])];
    for (const candidate of candidates) {
      const normCand = normalizeArabic(candidate);
      if (normInput === normCand) {
        return { isCorrect: true, canonicalAnswer: entry.canonical };
      }
      if (
        normCand.length >= 4 &&
        normInput.length >= 4 &&
        (normCand.includes(normInput) || normInput.includes(normCand)) &&
        Math.abs(normCand.length - normInput.length) <= 4
      ) {
        return { isCorrect: true, canonicalAnswer: entry.canonical };
      }
    }
  }

  return { isCorrect: false, canonicalAnswer: null };
}
