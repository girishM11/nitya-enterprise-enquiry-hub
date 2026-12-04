import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { HERO_SCENES, SITE_IMAGES } from "./images";

const images = [...Object.values(SITE_IMAGES), ...HERO_SCENES.map((scene) => scene.image)];

function localPaths(src: string, srcSet: string) {
  const responsivePaths = srcSet
    ? srcSet.split(",").map((entry) => entry.trim().split(" ")[0] ?? "")
    : [];
  return [src, ...responsivePaths];
}

describe("local image assets", () => {
  it("uses only standalone public asset paths", () => {
    for (const image of images) {
      for (const path of localPaths(image.src, image.srcSet)) {
        expect(path).toMatch(/^\/assets\//);
      }
    }
  });

  it("includes every original and responsive image in the project", () => {
    for (const image of images) {
      for (const path of localPaths(image.src, image.srcSet)) {
        expect(existsSync(`public${path}`), `Missing ${path}`).toBe(true);
      }
    }
  });
});
