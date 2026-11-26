import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOTS = ["content", "components", "app"];
const DASHES = /[–—]/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });
}

describe("copy rules", () => {
  it("has no em dashes or en dashes anywhere in source", () => {
    const offenders = ROOTS.flatMap(walk).filter((f) => DASHES.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
});
