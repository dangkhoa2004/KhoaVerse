"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { useEffectsEnabled } from "@/hooks/useEffectsEnabled";

const files = [
  {
    name: "khoa.ts",
    code: `const khoa = {
  role: "Creative Software Developer",
  school: "FPT Polytechnic Hải Phòng",
  builds: ["web", "app", "game"],
};

// Code. Create. Build.
while (khoa.hasIdea()) {
  khoa.code().create().build();
}`,
  },
  {
    name: "Main.java",
    code: `public class Main {
  public static void main(String[] args) {
    var ideas = List.of("web", "app", "game");

    // Code. Create. Build.
    for (var idea : ideas) {
      System.out.println("Build " + idea);
    }
  }
}`,
  },
  {
    name: "main.rs",
    code: `fn main() {
    let ideas = ["web", "app", "game"];

    // Code. Create. Build.
    for idea in ideas {
        println!("Build {idea}");
    }
}

// cargo run`,
  },
] as const;

const TOKEN = /(\/\/.*)|("[^"]*")|\b(const|while|public|class|static|void|var|for|new|fn|let|in|true)\b|\b([a-zA-Z]+!?)(?=\()/g;

/** Tô màu cú pháp cho vài đoạn mã ngắn ở trên, không cần thư viện. */
function highlight(code: string) {
  const parts: { start: number; text: string; className?: string }[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    if (match.index > last) parts.push({ start: last, text: code.slice(last, match.index) });
    parts.push({
      start: match.index,
      text: match[0],
      className: match[1] ? "text-muted" : match[2] ? "text-[#7ee7c7]" : match[3] ? "text-primary-soft" : "text-accent",
    });
    last = match.index + match[0].length;
  }
  parts.push({ start: last, text: code.slice(last) });
  return parts;
}

export function CodeWindow() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const file = files[active]!;
  return (
    <div className="plate overflow-clip bg-[#0c1122]">
      <div role="group" aria-label={t.about.codeFiles} className="flex border-b border-line bg-surface">
        {files.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="min-h-11 border-b-2 border-transparent px-4 font-mono text-sm text-muted transition-colors hover:text-text aria-pressed:border-accent aria-pressed:bg-[#0c1122] aria-pressed:text-text"
          >
            {item.name}
          </button>
        ))}
      </div>
      <TypedCode key={file.name} code={file.code} />
    </div>
  );
}

/** Gõ từng ký tự khi cuộn tới. Phần chưa gõ chỉ trong suốt nên chiều cao cố định và trình đọc màn hình vẫn đọc được. */
function TypedCode({ code }: { code: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const enabled = useEffectsEnabled();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          setTyped((count) => {
            if (count >= code.length) window.clearInterval(timer);
            return Math.min(code.length, count + 2);
          });
        }, 34);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [code, enabled]);

  const shown = enabled ? typed : code.length;
  return (
    <pre
      ref={ref}
      tabIndex={0}
      aria-label="Code"
      role="region"
      className="min-h-72 overflow-x-auto p-5 font-mono text-[0.84rem] leading-7 sm:text-sm"
    >
      <code>
        {highlight(code).map((part, index) => {
          const visible = part.text.slice(0, Math.max(0, shown - part.start));
          const caretHere = shown >= part.start && shown < part.start + part.text.length;
          return (
            <span key={index} className={part.className}>
              {visible}
              {caretHere && <span className="caret" />}
              <span className="opacity-0">{part.text.slice(visible.length)}</span>
            </span>
          );
        })}
        {shown >= code.length && <span className="caret" />}
      </code>
    </pre>
  );
}
