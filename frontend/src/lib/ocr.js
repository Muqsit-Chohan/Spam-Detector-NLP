export async function extractText(imageFile, onProgress = () => {}) {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng", 1, {
    logger: (message) => {
      if (message.status === "recognizing text") onProgress(message.progress);
    },
  });

  try {
    const { data } = await worker.recognize(imageFile);
    return data.text.replace(/\s*\n\s*/g, " ").trim();
  } finally {
    await worker.terminate();
  }
}
