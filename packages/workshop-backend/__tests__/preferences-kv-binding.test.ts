import { describe, expect, it } from "vitest";
import { PreferencesKvImpl } from "../src/preferences-kv-binding";

describe("PreferencesKvImpl", () => {
  it("stores dynamic keys and values under the Gadget-scoped prefix", async () => {
    let values = new Map<string, string>();
    let namespace = {
      get: async (key: string) => values.get(key) ?? null,
      put: async (key: string, value: string) => { values.set(key, value); },
    };
    let gadgetKv = new PreferencesKvImpl(namespace, "workspace:42");

    await gadgetKv.put("favorite-color", "blue");
    expect(await gadgetKv.get("favorite-color")).toBe("blue");
    expect([...values.keys()]).toEqual(["workspace:42:favorite-color"]);

    await gadgetKv.put("favorite-color", "green");
    expect(await gadgetKv.get("favorite-color")).toBe("green");

    let otherGadgetKv = new PreferencesKvImpl(namespace, "workspace:43");
    expect(await otherGadgetKv.get("favorite-color")).toBeNull();
  });
});
