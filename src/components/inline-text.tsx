import Link from "next/link";

const TOKEN = /(\[[^\]]+\]\([^)]+\))/g;

export function InlineText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <span key={index}>{part}</span>;
        const label = match[1];
        const href = match[2];
        if (href.startsWith("/downloads/")) {
          return (
            <a
              key={index}
              href={href}
              download
              className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              {label}
            </a>
          );
        }
        if (href.startsWith("/")) {
          return (
            <Link
              key={index}
              href={href}
              className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              {label}
            </Link>
          );
        }
        return (
          <a
            key={index}
            href={href}
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            rel="noopener noreferrer"
            target="_blank"
          >
            {label}
          </a>
        );
      })}
    </>
  );
}
