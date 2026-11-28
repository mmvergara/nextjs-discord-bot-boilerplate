"use client";
import { FormEvent, useState } from "react";

export default function RegisterCommandsForm() {
  const [registerCommandsKey, setRegisterCommandsKey] = useState("");
  const [status, setStatus] = useState("");

  const handleRegisterCommand = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (registerCommandsKey.length === 0) return;

    setStatus("Loading...");
    try {
      const res = await fetch("/api/discord-bot/register-commands", {
        method: "POST",
        headers: { Authorization: `Bearer ${registerCommandsKey}` },
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setStatus("Commands registered!");
    } catch (error) {
      console.error(error);
      setStatus("Something went wrong. Check the console for errors");
    }
  };

  return (
    <>
      <p>{status}</p>
      <form id="form-container" onSubmit={handleRegisterCommand}>
        <input
          id="register-command-input"
          type="password"
          placeholder="Register Commands Key"
          value={registerCommandsKey}
          onChange={(e) => setRegisterCommandsKey(e.target.value)}
        />
        <button
          id="register-command-btn"
          disabled={registerCommandsKey.length < 1}
          type="submit"
        >
          Register Commands
        </button>
      </form>
    </>
  );
}
