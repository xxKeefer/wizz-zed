/**
 * CMYK theme showcase — TypeScript.
 * Magenta = structure, Cyan = callables, Yellow = strings, Green = numbers.
 */
import { computed, ref, type Ref } from "vue";
import type { User } from "./types";

const API_BASE = "https://api.example.com/v2";
const MAX_RETRIES = 3;
const PI = 3.14159;

export enum Status {
  Idle = "idle",
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

interface FetchOptions<T> {
  url: string;
  retries?: number;
  parse: (raw: unknown) => T;
}

type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: Error };

// Generic fetch with retry + exponential backoff.
async function fetchJson<T>(opts: FetchOptions<T>): Promise<Result<T>> {
  const { url, retries = MAX_RETRIES, parse } = opts;
  let attempt = 0;

  while (attempt <= retries) {
    try {
      const res = await fetch(`${API_BASE}/${url}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { ok: true, value: parse(await res.json()) };
    } catch (err) {
      attempt += 1;
      const delay = 2 ** attempt * 100;
      console.warn(`retry ${attempt}/${retries} in ${delay}ms`);
      await sleep(delay);
    }
  }
  return { ok: false, error: new Error("exhausted retries") };
}

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export class UserStore {
  readonly #cache = new Map<number, User>();
  private status: Ref<Status> = ref(Status.Idle);

  get isReady(): boolean {
    return this.status.value === Status.Ready;
  }

  async load(id: number): Promise<User | null> {
    if (this.#cache.has(id)) return this.#cache.get(id) ?? null;

    this.status.value = Status.Loading;
    const result = await fetchJson<User>({
      url: `users/${id}`,
      parse: (raw) => raw as User,
    });

    if (result.ok) {
      this.#cache.set(id, result.value);
      this.status.value = Status.Ready;
      return result.value;
    }

    this.status.value = Status.Failed;
    return null;
  }
}

const store = new UserStore();
const activeCount = computed(() => store.isReady ? 1 : 0);
const greeting = `Loaded ${activeCount.value} active user(s) ✓`;

export { store, greeting, fetchJson };
