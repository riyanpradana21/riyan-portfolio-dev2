import { useEffect, useState } from "react";

export default function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const speed = deleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, index + 1));
        setIndex(index + 1);

        if (index === current.length) {
          setDeleting(true);
        }
      } else {
        setText(current.substring(0, index - 1));
        setIndex(index - 1);

        if (index === 0) {
          setDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, deleting, wordIndex, words]);

  return text;
}
