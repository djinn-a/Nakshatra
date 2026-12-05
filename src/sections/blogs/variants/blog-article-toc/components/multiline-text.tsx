// Single responsibility: Render strings with "\n" line breaks as <br /> fragments.
import { Fragment } from "react";

export function MultilineText({ text }: Readonly<{ text: string }>) {
  if (!text.includes("\n")) return <>{text}</>;
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={`${idx}-${line.slice(0, 16)}`}>
          {line}
          {idx < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}
