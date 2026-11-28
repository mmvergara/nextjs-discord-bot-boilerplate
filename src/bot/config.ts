import "server-only";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

// Read on access so a missing variable only fails the code path that needs it.
export const config = {
  get applicationId() {
    return required("NEXT_PUBLIC_APPLICATION_ID");
  },
  get botToken() {
    return required("BOT_TOKEN");
  },
  get publicKey() {
    return required("PUBLIC_KEY");
  },
  get registerCommandsKey() {
    return required("REGISTER_COMMANDS_KEY");
  },
};
