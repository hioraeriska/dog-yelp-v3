// Your Dog's One-Line Yelp Review of Living With You
// Writes a single review line (<= 199 characters) to entry.txt.
// The dog rates the household three stars and collects a cheese tax.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★☆☆ Dan opens string cheese at 12:40 a.m. like the wrapper is silent. It is not. I attend every performance. The tax is one strand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
