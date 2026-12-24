import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const testsDir = path.resolve("tests");
const outDir = path.resolve("/tmp/car-price-pro-tests");
fs.mkdirSync(outDir, { recursive: true });

const testFiles = fs
  .readdirSync(testsDir)
  .filter((f) => f.endsWith(".test.ts"))
  .map((f) => path.join(testsDir, f));

const esbuildBin = path.resolve("node_modules/.bin/esbuild");
const bundles = [];

for (const file of testFiles) {
  const outFile = path.join(outDir, `${path.basename(file)}.cjs`);
  execFileSync(
    esbuildBin,
    [
      file,
      "--bundle",
      "--platform=node",
      "--format=cjs",
      "--jsx=automatic",
      "--loader:.webp=dataurl",
      "--loader:.png=dataurl",
      "--loader:.jpg=dataurl",
      "--tsconfig=tsconfig.json",
      `--outfile=${outFile}`,
    ],
    { stdio: "inherit" },
  );
  bundles.push(outFile);
}

execFileSync(process.execPath, ["--test", ...bundles], { stdio: "inherit" });
