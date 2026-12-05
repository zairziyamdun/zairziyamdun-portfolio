import { describe, expect, it } from "vitest";
import en from "../messages/en.json";
import kk from "../messages/kk.json";
import ru from "../messages/ru.json";

type Tree = { [key: string]: string | Tree };

function leaves(tree: Tree, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.set(path, value);
    else for (const [k, v] of leaves(value, path)) out.set(k, v);
  }
  return out;
}

const reference = leaves(ru);

describe.each([
  ["kk", kk],
  ["en", en],
])("переводы %s", (_, messages) => {
  const current = leaves(messages);

  it("содержат те же ключи, что и ru", () => {
    expect([...current.keys()].sort()).toEqual([...reference.keys()].sort());
  });

  it("не содержат пустых строк", () => {
    const empty = [...current].filter(([, v]) => v.trim() === "");
    expect(empty).toEqual([]);
  });
});
