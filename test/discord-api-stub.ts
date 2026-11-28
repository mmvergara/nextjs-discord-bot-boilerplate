import { vi } from "vitest";

/** Replaces fetch with a stub that answers like Discord's REST API and records each call. */
export function stubDiscordApi(respond: (url: string, init: RequestInit) => Response) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init: RequestInit = {}) =>
    respond(String(input), init)
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

/** Echoes the submitted command definitions back, as Discord does for a bulk overwrite. */
export const echoCommands = (_url: string, init: RequestInit) =>
  Response.json(JSON.parse(String(init.body)));
