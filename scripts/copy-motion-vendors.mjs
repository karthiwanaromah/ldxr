import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

const destination = path.resolve("public/vendor");
await mkdir(destination, { recursive: true });

// Self-host one copy of each library; authored animation never imports a second.
for (const plugin of ["gsap", "ScrollTrigger", "SplitText", "CustomEase", "Draggable", "InertiaPlugin", "Flip"]) {
  await copyFile(`node_modules/gsap/dist/${plugin}.min.js`, `${destination}/${plugin}.min.js`);
}
await copyFile("node_modules/lenis/dist/lenis.min.js", `${destination}/lenis.min.js`);
await copyFile("node_modules/gsap/README.md", `${destination}/GSAP-NOTICE.md`);
await copyFile("node_modules/lenis/LICENSE", `${destination}/LENIS-LICENSE.txt`);
