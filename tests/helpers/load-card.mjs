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
    let html = "";
    const root = {
      listeners,
      writes: 0,
      heads: [],
      activeElement: null,
      imgStub: null,
      get innerHTML() {
        return html;
      },
      set innerHTML(value) {
        html = value;
        root.writes += 1;
        root.imgStub = null;
      },
      addEventListener: (type, fn) => {
        listeners[type] = fn;
      },
      // Just enough of the query API for the card's own lookups.
      querySelector: (selector) => {
        if (selector === "img" && html.includes("<img ")) {
          root.imgStub ??= {
            listeners: {},
            addEventListener(type, fn) {
              this.listeners[type] = fn;
            },
          };
          return root.imgStub;
        }
        return null;
      },
      querySelectorAll: (selector) => (selector === ".head" ? root.heads : []),
    };
    this.shadowRoot = root;
    return root;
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
    setTimeout,
    clearTimeout,
    console: { info: (...args) => logged.push(args.join(" ")), warn() {}, error() {} },
  };
  vm.createContext(context);
  vm.runInContext(BUNDLE, context, { filename: BUNDLE_URL.href });

  const Card = registry.get("ha-plant-care-card");
  const Editor = registry.get("ha-plant-care-card-editor");
  return { Card, Editor, window, registry, logged };
}

export const sensor = (state, unit = "") => ({ state: String(state), attributes: { unit_of_measurement: unit } });
