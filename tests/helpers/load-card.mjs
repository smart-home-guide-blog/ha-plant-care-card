import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";

// The card runs in a browser, but its render path only needs a few DOM pieces.
// We load the shipped bundle (dist/) into a vm context with tiny stand-ins, so a
// regression in what users actually install fails here, not in a dashboard.
// scripts/coverage.mjs points PLANT_BUNDLE at a throwaway build instead, to measure coverage.

export const BUNDLE_URL = process.env.PLANT_BUNDLE
  ? pathToFileURL(resolve(process.env.PLANT_BUNDLE))
  : new URL("../../dist/ha-plant-care-card.js", import.meta.url);
export const BUNDLE = readFileSync(BUNDLE_URL, "utf8");

export class FakeElement {
  constructor(tag = "") {
    this.tag = tag;
    this.children = [];
    this.listeners = {};
    this.events = [];
  }
  attachShadow() {
    const listeners = {};
    this.shadowRoot = { innerHTML: "", listeners, addEventListener: (type, fn) => (listeners[type] = fn) };
    return this.shadowRoot;
  }
  addEventListener(type, fn) {
    this.listeners[type] = fn;
  }
  appendChild(child) {
    this.children.push(child);
    return child;
  }
  dispatchEvent(event) {
    this.events.push(event);
  }
}

export function loadCard() {
  const registry = new Map();
  const logged = [];
  const window = {};
  const context = {
    window,
    HTMLElement: FakeElement,
    CustomEvent: class {
      constructor(type, init = {}) {
        this.type = type;
        Object.assign(this, init);
      }
    },
    customElements: { define: (tag, ctor) => registry.set(tag, ctor) },
    document: {
      createElement: (tag) => {
        const Ctor = registry.get(tag);
        return Ctor ? new Ctor() : new FakeElement(tag);
      },
    },
    console: { info: (...args) => logged.push(args.join(" ")), warn() {}, error() {} },
  };
  vm.createContext(context);
  vm.runInContext(BUNDLE, context, { filename: BUNDLE_URL.href });

  const Card = registry.get("ha-plant-care-card");
  const Editor = registry.get("ha-plant-care-card-editor");
  return { Card, Editor, window, registry, logged };
}

export const sensor = (state, unit = "") => ({ state: String(state), attributes: { unit_of_measurement: unit } });
