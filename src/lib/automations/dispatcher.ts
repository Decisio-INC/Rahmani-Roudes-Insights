export interface AutomationEventPayload {
  event:
    | "free_sample_requested"
    | "order_paid"
    | "subscription_activated"
    | "subscription_canceled"
    | "corporate_seat_assigned";
  email: string;
  data: Record<string, string | number | boolean | null>;
}

export interface AutomationResult {
  n8nDispatched: boolean;
  emailDispatched: boolean;
  mode: "live" | "sandbox_logged";
}

export async function dispatchAutomation(
  payload: AutomationEventPayload
): Promise<AutomationResult> {
  let n8nDispatched = false;
  let emailDispatched = false;

  const n8nUrl = process.env.N8N_WEBHOOK_URL;
  if (n8nUrl) {
    try {
      const res = await fetch(n8nUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.N8N_WEBHOOK_SECRET
            ? { "x-rri-webhook-secret": process.env.N8N_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          source: "rahmani-roudes-insights",
          timestamp: new Date().toISOString(),
          ...payload,
        }),
      });
      n8nDispatched = res.ok;
    } catch {
      n8nDispatched = false;
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.EMAIL_FROM || "research@rahmani-roudes.example";
  if (resendKey) {
    try {
      const subjectMap: Record<AutomationEventPayload["event"], string> = {
        free_sample_requested: "Your Free Research Excerpt — Rahmani-Roudès Insights",
        order_paid: "Order Confirmation & Report Access — Rahmani-Roudès Insights",
        subscription_activated: "Membership Activated — Rahmani-Roudès Insights",
        subscription_canceled: "Subscription Renewal Canceled — Rahmani-Roudès Insights",
        corporate_seat_assigned: "Corporate Library Access Granted — Rahmani-Roudès Insights",
      };
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [payload.email],
          subject: subjectMap[payload.event],
          text: JSON.stringify(payload.data, null, 2),
        }),
      });
      emailDispatched = res.ok;
    } catch {
      emailDispatched = false;
    }
  }

  return {
    n8nDispatched,
    emailDispatched,
    mode: n8nUrl || resendKey ? "live" : "sandbox_logged",
  };
}
