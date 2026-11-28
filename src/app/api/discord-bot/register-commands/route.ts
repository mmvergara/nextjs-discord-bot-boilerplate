import { isAuthorizedRegistration } from "@/bot/registration-key";
import { registerCommands } from "@/bot/registration";

export async function POST(req: Request) {
  try {
    if (!isAuthorizedRegistration(req)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    const registered = await registerCommands();
    console.log(`Registered ${registered.length} commands:`, registered.map((c) => c.name));
    return Response.json({ error: null, registered: registered.map((c) => c.name) });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Registration failed" }, { status: 500 });
  }
}
