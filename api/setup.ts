import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const token = process.env.YT_TELEGRAM_TOKEN ?? "";
  const secret = process.env.YT_TELEGRAM_WEBHOOK_SECRET ?? "";
  const webhookUrl = "https://yt-competitor.vercel.app/api/webhook";

  const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: webhookUrl,
      secret_token: secret,
      allowed_updates: ["message"],
      drop_pending_updates: true,
    }),
  });

  const result = await response.json();

  // Также получаем getWebhookInfo
  const infoRes = await fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`);
  const info = await infoRes.json();

  return res.status(200).json({ setWebhook: result, webhookInfo: info });
}
