import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { drift } from "../src/features/case-study/drift.ts";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);
const view = { speed: 0.15, viewportHeight: 900 };

describe("image drift", () => {
  it("counts from the top of the page for a layer visible on load", () => {
    close(drift({ ...view, scrollY: 200, layerTop: 300 }), 30);
  });

  it("counts from where any other layer reaches the top of the screen", () => {
    close(drift({ ...view, scrollY: 2000, layerTop: 2000 }), 0);
    close(drift({ ...view, scrollY: 1600, layerTop: 2000 }), -60);
    close(drift({ ...view, scrollY: 2200, layerTop: 2000 }), 30);
  });

  it("follows the reference exactly while there is room", () => {
    close(drift({ ...view, scrollY: 1800, layerTop: 2000, room: 66 }), -30);
  });

  it("stops at the edge of the room, so a whole screen is never cut off", () => {
    close(drift({ ...view, scrollY: 1000, layerTop: 2000, room: 66 }), -66);
    close(drift({ ...view, scrollY: 3000, layerTop: 2000, room: 66 }), 66);
  });

  it("does not move without room", () => {
    close(drift({ ...view, scrollY: 3000, layerTop: 2000, room: 0 }), 0);
    close(drift({ ...view, scrollY: 3000, layerTop: 2000, room: -4 }), 0);
  });
});
