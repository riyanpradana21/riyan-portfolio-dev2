"use client";

import { useEffect, useState } from "react";

const code = `import React from "react";

const Dev = () => {
  const name = "Riyan Pradana";
  const stack = ["Next.js", "React", "UI/UX"];

  return (
    <main className="p-8">
      <h1>{name}</h1>
      <p>{stack.join(" • ")}</p>
    </main>
  );
};

export default Dev;`;

export default function TypingCode() {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const speed = deleting ? 25 : 45;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(code.slice(0, index + 1));
        setIndex(index + 1);

        if (index === code.length) {
          setTimeout(() => setDeleting(true), 2000);
        }
      } else {
        setDisplayed(code.slice(0, index - 1));
        setIndex(index - 1);

        if (index === 0) {
          setDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, deleting]);

  return (
    <pre className="text-gray-200">
      <code>
        {displayed}
        <span className="animate-pulse">|</span>
      </code>
    </pre>
  );
}
