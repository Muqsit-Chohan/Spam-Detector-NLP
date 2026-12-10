import { useState } from "react";
import { checkMessage } from "../lib/api";

const MIN_LOADING_DURATION_MS = 900;

// Holds the state of one check: idle -> loading -> done
export function useSpamCheck() {
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  async function check(text) {
    if (!text.trim() || status === "loading") return;
    const startedAt = Date.now();
    setStatus("loading");
    const data = await checkMessage(text);
    const remaining = MIN_LOADING_DURATION_MS - (Date.now() - startedAt);
    if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
    setResult({ ...data, text, id: Date.now() });
    setStatus("done");
  }

  function reset() {
    setStatus("idle");
    setResult(null);
  }

  return { status, result, check, reset };
}
