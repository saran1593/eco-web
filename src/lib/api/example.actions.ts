"use server";

import { z } from "zod";
import { getServerConfig } from "../config.server";

const greetingSchema = z.object({ name: z.string().min(1) });

export async function getGreeting(input: { name: string }) {
  const result = greetingSchema.safeParse(input);
  if (!result.success) {
    throw new Error("Invalid input");
  }

  const config = getServerConfig();
  return {
    greeting: `Hello, ${result.data.name}!`,
    mode: config.nodeEnv ?? "unknown",
  };
}
