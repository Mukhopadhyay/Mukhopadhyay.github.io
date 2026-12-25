export type HuggingFaceRepo = {
  kind: "Dataset" | "Space" | "Model";
  owner?: string;
  name: string;
};

/**
 * Reads the repo out of a Hugging Face URL, so the card needs no network call.
 * /datasets/{owner}/{name}, /spaces/{owner}/{name}, or /{owner}/{name} for models.
 */
export function parseHuggingFaceUrl(url: string): HuggingFaceRepo | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.hostname !== "huggingface.co") return null;

  const parts = parsed.pathname.split("/").filter(Boolean);
  const kind =
    parts[0] === "datasets" ? "Dataset" : parts[0] === "spaces" ? "Space" : "Model";
  if (kind !== "Model") parts.shift();
  if (parts.length === 0) return null;

  // Some older repos have no owner segment, e.g. /datasets/squad.
  const [first, second] = parts;
  return second ? { kind, owner: first, name: second } : { kind, name: first };
}
