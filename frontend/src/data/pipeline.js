// The steps a message goes through, in order (matches backend/src/preprocessing.py)
export const PIPELINE = [
  { title: "Clean the text", text: "Lowercase everything, remove punctuation, and swap links and numbers for placeholders." },
  { title: "Split into words", text: "The NLTK tokenizer cuts the message into individual words." },
  { title: "Simplify the words", text: "Drop filler words like \"the\" and \"is\", then reduce each word to its root." },
  { title: "Turn words into numbers", text: "TF-IDF gives more weight to words that are rare overall but common in this message." },
  { title: "Classify", text: "Naive Bayes compares the numbers against what it learned and returns a spam probability." },
];
