import { rmSync } from "node:fs";

console.log("removing previous files..");
rmSync("./npm", { recursive: true, force: true });

console.log("building package..");
const proc = Bun.spawnSync(["bun", "build", "--library", "./mod.ts", "--outdir", "./npm"], {
  stdout: "inherit",
  stderr: "inherit",
});

if (!proc.success) {
  throw new Error("bun build failed");
}

console.log("all done!");
