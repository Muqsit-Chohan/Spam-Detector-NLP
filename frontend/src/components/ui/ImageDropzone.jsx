import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImageUp, Loader2 } from "lucide-react";
import { extractText } from "../../lib/ocr";

export default function ImageDropzone({ onText }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");

  const readImage = useCallback(async (file) => {
    if (busy) return;
    if (!file || !file.type.startsWith("image/")) {
      setMessage("Please choose an image file, such as PNG or JPG.");
      return;
    }

    setPreview(URL.createObjectURL(file));
    setMessage("");
    setProgress(0);
    setBusy(true);

    try {
      const text = await extractText(file, setProgress);
      if (text) {
        onText(text);
        setMessage("Text copied into the box above. Fix anything that looks wrong, then press Check message.");
      } else {
        setMessage("No text found in this image. Try a sharper, closer screenshot.");
      }
    } catch (error) {
      console.error("Could not read text from image.", error);
      setMessage("Could not read this image. Check your internet connection (the reader downloads once) and try again.");
    } finally {
      setBusy(false);
    }
  }, [busy, onText]);

  useEffect(() => {
    if (!preview) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  useEffect(() => {
    const onPaste = (event) => {
      const file = [...event.clipboardData.files].find((item) => item.type.startsWith("image/"));
      if (file) {
        event.preventDefault();
        readImage(file);
      }
    };

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [readImage]);

  return (
    <div className="mt-6">
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          readImage(event.dataTransfer.files[0]);
        }}
        className={`flex w-full items-center gap-4 rounded-2xl border-2 border-dashed p-4 text-left transition disabled:cursor-wait disabled:opacity-60 ${dragging ? "border-ink bg-paper" : "border-slate/40 hover:border-ink"}`}
      >
        {preview ? (
          <img src={preview} alt="Uploaded screenshot" className="size-14 rounded-lg object-cover" />
        ) : (
          <ImageUp className="size-8 shrink-0 text-slate" />
        )}
        <span>
          <span className="block font-semibold">Have a screenshot instead?</span>
          <span className="block text-sm text-slate">Drop an image here, click to choose one, or paste it with Ctrl+V.</span>
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        disabled={busy}
        onChange={(event) => {
          const file = event.target.files[0];
          event.target.value = "";
          if (file) readImage(file);
        }}
      />

      {busy && (
        <div className="mt-3">
          <p className="flex items-center gap-2 text-sm text-slate">
            <Loader2 className="size-4 animate-spin" /> Reading text from the image
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper">
            <motion.div
              className="h-full bg-ink"
              animate={{ width: `${Math.max(progress, 0.05) * 100}%` }}
            />
          </div>
        </div>
      )}
      {message && !busy && <p className="mt-3 text-sm text-slate" role="status">{message}</p>}
    </div>
  );
}
