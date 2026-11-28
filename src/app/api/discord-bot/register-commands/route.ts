import { discord_api } from "@/utils/discord-api";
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

    const registerCommands = await discord_api.put(
      `/applications/${process.env.NEXT_PUBLIC_APPLICATION_ID!}/commands`,
      arrayOfSlashCommandsRegisterJSON
    );

    console.log("== COMMANDS REGISTERED ===");
    console.log(registerCommands.data);
    console.log("== COMMANDS REGISTERED ===");

    return NextResponse.json({ error: null });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Error Occured" }, { status: 500 });
  }
}
