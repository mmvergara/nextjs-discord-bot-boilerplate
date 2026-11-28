import "server-only";
import { createHash, timingSafeEqual } from "crypto";
import { REGISTER_COMMANDS_KEY } from "@/config";

const digest = (value: string) => createHash("sha256").update(value).digest();

// Compares hashes so the check takes the same time whatever the key's length or contents.
export function isAuthorizedRegistration(req: Request): boolean {
  const header = req.headers.get("authorization") ?? "";
  const provided = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!provided) return false;
  return timingSafeEqual(digest(provided), digest(REGISTER_COMMANDS_KEY));
}
