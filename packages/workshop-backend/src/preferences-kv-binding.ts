import { RpcTarget } from "cloudflare:workers";
import { validateRpc } from "capnweb-validate";

/** The KV operations exposed to one Gadget. */
export interface PreferencesKvNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

/**
 * A Gadget-scoped view of the backend's local preferences KV namespace.
 * The namespace itself is never exposed; every key is isolated by workspace and Gadget ID.
 */
@validateRpc()
export class PreferencesKvImpl extends RpcTarget {
  constructor(private namespace: PreferencesKvNamespace, private prefix: string) {
    super();
  }

  get(key: string): Promise<string | null> {
    return this.namespace.get(this.scopedKey(key));
  }

  put(key: string, value: string): Promise<void> {
    return this.namespace.put(this.scopedKey(key), value);
  }

  private scopedKey(key: string): string {
    return `${this.prefix}:${key}`;
  }
}
