import type { Listing, ReviewDecision } from "../src/data/schema.ts";
import { readJson } from "./lib/files.ts";
import { validatePublished } from "./lib/review.ts";
const flags = process.argv.slice(2);
if (flags.some((flag) => flag !== "--require-listings"))
  throw new Error("Only --require-listings is supported");
const data = readJson<Listing[]>("src/data/scholarships.json"),
  reviews = readJson<ReviewDecision[]>("data/reviews.json");
validatePublished(data, reviews);
if (flags.includes("--require-listings") && !data.length)
  throw new Error(
    "LAUNCH BLOCKED: public scholarship dataset is empty. Import research, obtain content-bound publication approvals, and run npm run generate:data before release. Development checks may use an empty dataset.",
  );
console.log(
  `Public dataset: ${data.length} approved records; matching content-bound decisions confirmed.`,
);
