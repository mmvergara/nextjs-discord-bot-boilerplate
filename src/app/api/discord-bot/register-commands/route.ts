import { discordFetch } from "@/utils/discord-api";
import { CLIENT_APPLICATION_ID } from "@/config";
import getCommands from "@/utils/getCommands";
import { NextResponse } from "next/server";
import { isAuthorizedRegistration } from "@/utils/register-commands-key";

export async function POST(req: Request) {
  if (!isAuthorizedRegistration(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const allCommands = await getCommands();
    const arrayOfSlashCommandsRegister = Object.values(allCommands);
    const arrayOfSlashCommandsRegisterJSON = arrayOfSlashCommandsRegister.map(
      (command) => command.register.toJSON()
    );

    const registerCommands = await discordFetch(
      `/applications/${CLIENT_APPLICATION_ID}/commands`,
      { method: "PUT", body: JSON.stringify(arrayOfSlashCommandsRegisterJSON) }
    );

    console.log("== COMMANDS REGISTERED ===");
    console.log(registerCommands);
    console.log("== COMMANDS REGISTERED ===");

    return NextResponse.json({ error: null });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Error Occured" }, { status: 500 });
  }
}
