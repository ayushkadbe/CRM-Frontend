import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import extensionPrivacyPolicy from "../../extension_policies/PrivacyPolicy.md?raw";

type Block =
  | { type: "h1" | "h2" | "h3"; text: string }
  | { type: "p"; lines: string[] }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; rows: string[][] };

const sectionWrap = "mx-auto w-full max-w-[1180px] px-4 md:px-6";

const parseMarkdown = (content: string): Block[] => {
  const lines = content.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push({ type: "h1", text: trimmed.slice(2) });
      index += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({ type: "h2", text: trimmed.slice(3) });
      index += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push({ type: "h3", text: trimmed.slice(4) });
      index += 1;
      continue;
    }

    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        const cells = lines[index]
          .trim()
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim());
        rows.push(cells);
        index += 1;
      }
      const filteredRows = rows.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell)));
      blocks.push({ type: "table", rows: filteredRows });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    if (trimmed.startsWith("-")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("-")) {
        items.push(lines[index].trim().slice(1).trim());
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (index < lines.length) {
      const current = lines[index];
      const currentTrimmed = current.trim();
      if (
        !currentTrimmed ||
        currentTrimmed.startsWith("#") ||
        currentTrimmed.startsWith("|") ||
        currentTrimmed.startsWith("-") ||
        /^\d+\.\s+/.test(currentTrimmed)
      ) {
        break;
      }
      paragraphLines.push(current);
      index += 1;
    }
    blocks.push({ type: "p", lines: paragraphLines });
  }

  return blocks;
};

const renderInline = (text: string) => {
  // Handle markdown links [text](url) and plain URLs
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)|https?:\/\/[^\s]+/g;
  const parts: (string | React.ReactNode)[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    // Add text before link
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const fullMatch = match[0];
    
    // Check if it's a markdown link or plain URL
    if (fullMatch.startsWith("[")) {
      // Markdown link format
      const linkText = match[1];
      const url = match[2];
      const isExternal = url.startsWith("http");
      
      if (isExternal) {
        parts.push(
          <a
            key={`link-${match.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#169a4d] hover:underline"
          >
            {linkText}
          </a>
        );
      } else {
        parts.push(
          <Link
            key={`link-${match.index}`}
            to={url}
            className="text-[#169a4d] hover:underline"
          >
            {linkText}
          </Link>
        );
      }
    } else {
      // Plain URL
      parts.push(
        <a
          key={`url-${match.index}`}
          href={fullMatch}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#169a4d] hover:underline"
        >
          {fullMatch}
        </a>
      );
    }

    lastIndex = match.index + fullMatch.length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  if (parts.length === 0) {
    parts.push(text);
  }

  // Now handle inline code
  const finalParts: React.ReactNode[] = [];
  for (const part of parts) {
    if (typeof part === "string") {
      const codeParts = part.split(/(`[^`]+`)/g);
      for (const codePart of codeParts) {
        if (codePart.startsWith("`") && codePart.endsWith("`")) {
          finalParts.push(
            <code key={`code-${codePart}`} className="rounded bg-[#F3F4F6] px-1 py-0.5 font-mono text-[0.95em]">
              {codePart.slice(1, -1)}
            </code>
          );
        } else {
          finalParts.push(codePart);
        }
      }
    } else {
      finalParts.push(part);
    }
  }

  return finalParts.length > 0 ? finalParts : text;
};

const Policies = () => {
  const blocks = parseMarkdown(extensionPrivacyPolicy);

  useEffect(() => {
    document.title = "Privacy Policy - AzuWhat";
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#1F2937]">
      <Navbar />

      <main className="py-16 md:py-20">
        <div className={`${sectionWrap} max-w-5xl`}>
          <Link to="/" className="text-sm font-medium text-[#169a4d] hover:underline">
            Back to Home
          </Link>

          <div className="mt-6 rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)] md:p-10">
            <div className="mt-10 space-y-6">
              {blocks.map((block, index) => {
                if (block.type === "h1") {
                  return (
                    <h2 key={index} className="pt-2 text-2xl font-bold md:text-3xl">
                      {renderInline(block.text)}
                    </h2>
                  );
                }

                if (block.type === "h2") {
                  return (
                    <h3 key={index} className="pt-4 text-xl font-semibold md:text-2xl">
                      {renderInline(block.text)}
                    </h3>
                  );
                }

                if (block.type === "h3") {
                  return (
                    <h4 key={index} className="pt-2 text-lg font-semibold md:text-xl">
                      {renderInline(block.text)}
                    </h4>
                  );
                }

                if (block.type === "p") {
                  return (
                    <div key={index} className="space-y-3 text-[15px] leading-7 text-[#374151]">
                      {block.lines.map((line, lineIndex) => (
                        <p key={`${index}-${lineIndex}`} className="whitespace-pre-wrap break-words">
                          {renderInline(line)}
                        </p>
                      ))}
                    </div>
                  );
                }

                if (block.type === "ul") {
                  return (
                    <ul key={index} className="list-disc space-y-2 pl-6 text-[15px] leading-7 text-[#374151]">
                      {block.items.map((item, itemIndex) => (
                        <li key={`${index}-${itemIndex}`} className="whitespace-pre-wrap break-words">
                          {renderInline(item)}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "ol") {
                  return (
                    <ol key={index} className="list-decimal space-y-2 pl-6 text-[15px] leading-7 text-[#374151]">
                      {block.items.map((item, itemIndex) => (
                        <li key={`${index}-${itemIndex}`} className="whitespace-pre-wrap break-words">
                          {renderInline(item)}
                        </li>
                      ))}
                    </ol>
                  );
                }

                return (
                  <div key={index} className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
                    <table className="min-w-full border-collapse text-left text-sm">
                      <tbody>
                        {block.rows.map((row, rowIndex) => (
                          <tr key={`${index}-${rowIndex}`} className="border-b border-[#E5E7EB] last:border-b-0">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={`${index}-${rowIndex}-${cellIndex}`}
                                className={`px-4 py-3 align-top text-[#374151] ${rowIndex === 0 ? "bg-[#F9FAFB] font-semibold text-[#111827]" : ""}`}
                              >
                                <div className="whitespace-pre-wrap break-words">{renderInline(cell)}</div>
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Policies;
