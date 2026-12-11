// @vitest-environment node
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { build } from "vite";
import { expect, it } from "vitest";
import { contentHash } from "../../scripts/lib/importer";
import { scholarshipDataPlugin } from "../../scripts/lib/data-plugin";

const scholarship = {
  id: "synthetic-release-only",
  name: "SYNTHETIC approved production listing",
  provider: "SYNTHETIC provider",
  informationUrl: "https://example.invalid",
};
const listing = { ...scholarship, reviewStatus: "approved" };
const review = {
  id: scholarship.id,
  contentHash: contentHash(scholarship),
  status: "approved",
  reviewer: "SYNTHETIC reviewer",
  reviewedAt: "2026-11-01",
  note: "SYNTHETIC test evidence only; not a real approval",
};
function fixture() {
  mkdirSync(resolve("reports"), { recursive: true });
  const root = mkdtempSync(resolve("reports/release-test-"));
  mkdirSync(join(root, "src/data"), { recursive: true });
  mkdirSync(join(root, "data"));
  return root;
}
it("allows empty development data but blocks launch until approved listings exist", () => {
  const root = fixture();
  const check = resolve("scripts/check-data.ts");
  const run = (...flags: string[]) =>
    spawnSync(process.execPath, [check, ...flags], {
      cwd: root,
      encoding: "utf8",
    });
  try {
    writeFileSync(join(root, "src/data/scholarships.json"), "[]");
    writeFileSync(join(root, "data/reviews.json"), "[]");
    expect(run().status).toBe(0);
    const empty = run("--require-listings");
    expect(empty.status).toBe(1);
    expect(empty.stderr).toContain("LAUNCH BLOCKED");
    writeFileSync(
      join(root, "src/data/scholarships.json"),
      JSON.stringify([listing]),
    );
    writeFileSync(join(root, "data/reviews.json"), JSON.stringify([review]));
    expect(run("--require-listings").status).toBe(0);
    for (const status of ["pending-review", "needs-correction"]) {
      writeFileSync(
        join(root, "data/reviews.json"),
        JSON.stringify([{ ...review, status }]),
      );
      expect(run("--require-listings").status).toBe(1);
    }
    expect(run("--unknown-flag").status).toBe(1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
it("embeds approved public data without private research or review notes", async () => {
  const root = fixture();
  try {
    writeFileSync(
      join(root, "src/data/scholarships.json"),
      JSON.stringify([listing]),
    );
    writeFileSync(join(root, "data/reviews.json"), JSON.stringify([review]));
    writeFileSync(
      join(root, "index.html"),
      '<script type="module" src="/entry.js"></script>',
    );
    writeFileSync(
      join(root, "entry.js"),
      'import data,{preview,dataError} from "virtual:fym-data"; console.log(data,preview,dataError)',
    );
    const output = await build({
      root,
      configFile: false,
      plugins: [scholarshipDataPlugin(root)],
      logLevel: "silent",
      build: { write: false },
    });
    const result = Array.isArray(output) ? output[0] : output;
    if (!("output" in result)) throw new Error("Unexpected build result");
    const text = result.output
      .map((o) => ("code" in o ? o.code : String(o.source)))
      .join("");
    expect(text).toContain(scholarship.name);
    expect(text).not.toContain(review.note);
    expect(text).not.toContain(review.reviewer);
    expect(text).not.toContain("pending-review");
    expect(text).not.toContain("Research data could not be loaded");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
