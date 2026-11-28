import { describe, expect, it } from "vitest";
import { commands } from "./index";

// Checks the registry is well formed, not what any Command does.
describe("command registry", () => {
  it("gives every Command a unique name, since dispatch looks Commands up by name", () => {
    const names = commands.map((c) => c.data.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("produces a valid definition for every Command", () => {
    for (const command of commands) {
      expect(() => command.data.toJSON(), `/${command.data.name}`).not.toThrow();
    }
  });

  it("stays within Discord's limit of 100 commands", () => {
    expect(commands.length).toBeLessThanOrEqual(100);
  });
});
