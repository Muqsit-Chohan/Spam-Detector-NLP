import { useState } from "react";
import { checkMessage } from "../lib/api";

// Holds the state of one check: idle -> loading -> done
export function useSpamCheck() {
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  async function check(text) {
    if (!text.trim() || status === "loading") return;
    setStatus("loading");
    const data = await checkMessage(text);
    setResult({ ...data, text, id: Date.now() });
    setStatus("done");
  }

  function reset() {
    setStatus("idle");
    setResult(null);
  }

  return { status, result, check, reset };
}
