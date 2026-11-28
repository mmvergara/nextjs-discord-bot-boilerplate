"use client";
import { FormEvent, useRef, useState, useTransition } from "react";

type Result = { kind: "success" | "error"; message: string };

async function requestRegistration(registerCommandsKey: string): Promise<Result> {
  try {
    const res = await fetch("/api/discord-bot/register-commands", {
      method: "POST",
      headers: { Authorization: `Bearer ${registerCommandsKey}` },
    });
    if (res.status === 401) {
      return {
        kind: "error",
        message: "That key doesn’t match REGISTER_COMMANDS_KEY. Check the value set in your deployment.",
      };
    }
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    const { registered } = (await res.json()) as { registered: string[] };
    return {
      kind: "success",
      message: `Registered ${registered.length} commands. They can take a few minutes to appear everywhere.`,
    };
  } catch (error) {
    console.error(error);
    return { kind: "error", message: "Registration failed. Check the server logs for details." };
  }
}

export default function RegisterCommandsForm() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleRegisterCommand = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const registerCommandsKey = String(new FormData(e.currentTarget).get("registerCommandsKey") ?? "");
    if (registerCommandsKey.length === 0) {
      setResult({ kind: "error", message: "Enter your register commands key first." });
      inputRef.current?.focus();
      return;
    }

    startTransition(async () => {
      const next = await requestRegistration(registerCommandsKey);
      startTransition(() => setResult(next));
    });
  };

  const statusKind = isPending ? "loading" : (result?.kind ?? "idle");

  return (
    <form className="register-form" onSubmit={handleRegisterCommand} noValidate>
      <label className="label" htmlFor="register-commands-key">
        Register commands key
      </label>
      <div className="input-row">
        <input
          ref={inputRef}
          id="register-commands-key"
          name="registerCommandsKey"
          className="input"
          type="password"
          autoComplete="off"
          spellCheck={false}
          placeholder="Paste your REGISTER_COMMANDS_KEY…"
          aria-describedby="register-commands-status"
          aria-invalid={statusKind === "error" || undefined}
          onChange={() => setResult(null)}
        />
        <button className="button button-secondary" disabled={isPending} type="submit">
          {isPending ? "Registering…" : "Register Commands"}
        </button>
      </div>
      <p
        id="register-commands-status"
        className={`status status-${statusKind}`}
        role="status"
        aria-live="polite"
      >
        {isPending ? "" : result?.message}
      </p>
    </form>
  );
}
