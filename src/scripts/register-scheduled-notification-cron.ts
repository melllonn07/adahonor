import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

import { Client } from "@upstash/qstash";

async function main() {
  const token = process.env.QSTASH_TOKEN;
  const appUrl =
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : process.env.NEXT_PUBLIC_APP_URL;

  if (!token) {
    throw new Error("QSTASH_TOKEN tidak ditemukan di file .env");
  }

  if (!appUrl) {
    throw new Error("NEXT_PUBLIC_APP_URL tidak ditemukan di file .env");
  }

  const client = new Client({ token });

  const result = await client.schedules.create({
    destination: `${appUrl}/api/cron/proccess-scheduled-notifications`,
    scheduleId: "scheduled-notification-dispatcher",
    cron: "*/5 * * * *",
  });

  console.log("Schedule registered:", result);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
