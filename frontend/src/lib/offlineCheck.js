// Rough keyword check, used only when the Flask server is not running.
const SPAM_WORDS = ["free", "win", "won", "winner", "prize", "claim", "urgent", "cash", "click", "offer", "congratulations", "reply", "pin", "limited", "bonus", "loan", "verify"];
const STOPWORDS = ["the", "a", "an", "is", "are", "to", "of", "and", "you", "your", "we", "at", "with", "now", "still", "this"];

export function offlineCheck(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  const flagged = [...new Set(words.filter((w) => SPAM_WORDS.includes(w)))];
  const hasLink = /https?:\/\/|www\./i.test(text);
  const spamProb = Math.min(0.97, 0.06 + flagged.length * 0.2 + (hasLink ? 0.25 : 0));
  return {
    label: spamProb > 0.5 ? "spam" : "ham",
    spam_prob: spamProb,
    flagged,
    tokens: words.filter((w) => !STOPWORDS.includes(w)),
    offline: true,
  };
}
