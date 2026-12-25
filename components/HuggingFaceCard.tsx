import type { HuggingFaceRepo } from "@/lib/huggingface";

type Props = { url: string; repo: HuggingFaceRepo };

/** A Hugging Face repo as a bordered card inside a project row. */
export default function HuggingFaceCard({ url, repo }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group/hf mt-3 flex items-center justify-between gap-4 rounded-xl border border-border bg-surface/40 px-4 py-3 transition-colors duration-300 hover:border-accent/35"
    >
      <span className="min-w-0">
        <span className="block font-mono text-meta text-subtle-foreground">
          Hugging Face · {repo.kind}
        </span>
        <span className="mt-0.5 block font-mono text-sm break-words">
          {repo.owner && <span className="text-muted-foreground">{repo.owner}/</span>}
          <span className="font-medium transition-colors group-hover/hf:text-accent">
            {repo.name}
          </span>
        </span>
      </span>
      <span
        aria-hidden
        className="shrink-0 text-subtle-foreground transition-[color,translate] duration-500 ease-spring group-hover/hf:-translate-y-px group-hover/hf:translate-x-px group-hover/hf:text-accent motion-reduce:transition-none motion-reduce:translate-none"
      >
        ↗
      </span>
    </a>
  );
}
