import { Router } from "express";
import crypto from "crypto";

const router = Router();

const PIXEL_ID = "2004477916831046";
const ACCESS_TOKEN = "EAFhZBhZCrjNWgBRDzVfRE359Vj2vRzijF7NA5obM2eGZBz8eIoULipglJCeaOIgx2FvYMZAZBC37EHrztfmhBhUscbSzi9CSZBWDkWdrLAOgtlbD4aNAdsDs9lDH8nZBulK3HFWHgSDuX89keqverrAONZBiA38JiHfZCdj2PmARRH1PQc5vcnIqmsvfUntiD1wZDZD";

function hashSHA256(value: string): string {
  return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

router.post("/facebook-event", async (req, res) => {
  try {
    const { event_name = "PageView", client_ip_address, client_user_agent, fbp, fbc, event_source_url } = req.body;

    const ip = client_ip_address || req.headers["x-forwarded-for"] || req.socket.remoteAddress || "";
    const ua = client_user_agent || req.headers["user-agent"] || "";

    const payload = {
      data: [
        {
          event_name,
          event_time: Math.floor(Date.now() / 1000),
          action_source: "website",
          event_source_url: event_source_url || "https://coreonintense.com.br",
          user_data: {
            client_ip_address: Array.isArray(ip) ? ip[0] : ip,
            client_user_agent: ua,
            ...(fbp ? { fbp } : {}),
            ...(fbc ? { fbc } : {}),
          },
        },
      ],
    };

    const response = await fetch(
      `https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

export default router;
