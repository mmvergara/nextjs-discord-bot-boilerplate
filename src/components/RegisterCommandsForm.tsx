"use client";
import { FormEvent, useState } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export default function RegisterCommandsForm() {
  const [registerCommandsKey, setRegisterCommandsKey] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const handleRegisterCommand = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (registerCommandsKey.length === 0) return;

    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/discord-bot/register-commands", {
        method: "POST",
        headers: { Authorization: `Bearer ${registerCommandsKey}` },
      });
      if (res.status === 401) {
        setStatus({ kind: "error", message: "That key doesn't match REGISTER_COMMANDS_KEY." });
        return;
      }
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      const { registered } = (await res.json()) as { registered: string[] };
      setStatus({
        kind: "success",
        message: `Registered ${registered.length} commands. They can take a few minutes to appear everywhere.`,
      });
    } catch (error) {
      console.error(error);
      setStatus({ kind: "error", message: "Registration failed. Check the server logs for details." });
    }
  };

  const loading = status.kind === "loading";

  return (
    <form className="register-form" onSubmit={handleRegisterCommand}>
      <label className="label" htmlFor="register-commands-key">
        Register commands key
      </label>
      <div className="input-row">
        <input
          id="register-commands-key"
          className="input"
          type="password"
          autoComplete="off"
          placeholder="Your REGISTER_COMMANDS_KEY"
          value={registerCommandsKey}
          onChange={(e) => setRegisterCommandsKey(e.target.value)}
        />
        <button
          className="button button-secondary"
          disabled={registerCommandsKey.length < 1 || loading}
          type="submit"
        >
          {loading ? "Registering…" : "Register"}
        </button>
      </div>
      <p className={`status status-${status.kind}`} role="status" aria-live="polite">
        {status.kind === "success" || status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
