import assert from "node:assert/strict";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import { annotationPalette } from "../client/annotation-visuals";

type Ink = { anchor: HTMLElement; host: HTMLElement; surface: HTMLElement };

const fixture = (markup: string, anchorId: string): Ink => {
  const dom = new JSDOM(`<html><body>${markup}</body></html>`, { pretendToBeVisual: true, url: "https://app.paseo.test/" });
  const { document, HTMLElement } = dom.window;
  const anchor = document.getElementById(anchorId);
  const host = document.getElementById("host");
  const surface = document.getElementById("surface");
  if (!(anchor instanceof HTMLElement) || !(host instanceof HTMLElement) || !(surface instanceof HTMLElement)) throw new Error("Fixture DOM is missing");
  return { anchor, host, surface };
};

const darkPane = (anchorColor: string) => `
  <div id="surface" style="color: rgb(230, 231, 232); background: rgb(24, 24, 27)">
    <div id="anchor" style="color: ${anchorColor}"><span id="ink">ignored</span></div>
  </div>
  <div id="host"></div>`;

const luminanceOf = (color: string): number => {
  const [r, g, b] = color.match(/\d+(\.\d+)?/g)?.slice(0, 3).map((value) => Number(value) / 255) ?? [];
  if (r === undefined || g === undefined || b === undefined) throw new Error(`unparsed colour: ${color}`);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

test("keeps the sampled colour when it reads against the surface", () => {
  const { anchor, host, surface } = fixture(darkPane("rgb(230, 231, 232)"), "anchor");
  annotationPalette(host, anchor, surface);
  assert.equal(host.style.getPropertyValue("--quote-fg"), "rgb(230, 231, 232)");
  assert.equal(host.style.getPropertyValue("--quote-bg"), "rgb(24, 24, 27)");
});

test("takes a readable ancestor colour over an unreadable container colour", () => {
  const { anchor, host, surface } = fixture(darkPane("rgb(0, 0, 0)"), "anchor");
  annotationPalette(host, anchor, surface);
  assert.equal(host.style.getPropertyValue("--quote-fg"), "rgb(230, 231, 232)");
});

test("falls back to a readable ink when nothing up the chain reads", () => {
  const markup = `
    <div id="surface" style="color: rgb(0, 0, 0); background: rgb(24, 24, 27)">
      <div id="anchor" style="color: rgb(0, 0, 0)"></div>
    </div>
    <div id="host"></div>`;
  const { anchor, host, surface } = fixture(markup, "anchor");
  annotationPalette(host, anchor, surface);
  assert.ok(luminanceOf(host.style.getPropertyValue("--quote-fg")) > 0.5, host.style.getPropertyValue("--quote-fg"));
});

test("keeps a readable dark ink on a light surface", () => {
  const markup = `
    <div id="surface" style="color: rgb(24, 24, 27); background: rgb(255, 255, 255)">
      <div id="anchor" style="color: rgb(24, 24, 27)"></div>
    </div>
    <div id="host"></div>`;
  const { anchor, host, surface } = fixture(markup, "anchor");
  annotationPalette(host, anchor, surface);
  assert.equal(host.style.getPropertyValue("--quote-fg"), "rgb(24, 24, 27)");
});
