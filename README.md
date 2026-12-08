# SMS Spam Detector

Check whether an SMS message is likely to be spam. The detector analyzes the message and shows a spam probability along with words that influenced its result.

## What happens to your message

1. **Clean the text** — Convert it to lowercase, remove punctuation, and replace links and numbers with placeholders.
2. **Split into words** — Use NLTK to tokenize the message.
3. **Simplify the words** — Remove common filler words and reduce words to their roots.
4. **Turn words into numbers** — Use TF-IDF to give more weight to words that are distinctive in the message.
5. **Classify** — Naive Bayes uses the resulting features to estimate the probability that the message is spam.

## Model comparison

All three models were trained on the same 80% of messages and evaluated on the same unseen 20%.

| Model | Accuracy | F1 score for spam |
| --- | ---: | ---: |
| Naive Bayes | 98.2% | 92.7% |
| Logistic Regression | 97.5% | 90.4% |
| Linear SVM | 98.7% | 95.0% |

Linear SVM scored highest in this evaluation. The detector uses Naive Bayes to provide a spam probability and highlight influential words. Results are based on this dataset and evaluation split; they do not guarantee that every message will be classified correctly.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Python, Flask
- **NLP and machine learning:** NLTK, scikit-learn (TF-IDF and Naive Bayes)

## Run locally

You will need Python with pip and Node.js with npm installed. Start the backend and frontend in two separate terminals from the project folder.

### 1. Start the backend

```bash
cd backend
pip install -r requirements.txt
python api/app.py
```

The API will run at `http://localhost:5000`.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`) in your browser.

