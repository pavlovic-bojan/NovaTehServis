import { Resend } from "resend";
import { site } from "@/lib/site";

// Slanje mejlova za agent-contact double opt-in. Nista ne stize timu dok korisnik
// (vlasnik adrese) ne potvrdi klikom na link. Koristi Resend (isti kao forme).

export type AgentLead = {
  name: string;
  email: string;
  phone?: string;
  service: string; // slug usluge ili "drugo"
  brand?: string;
  address?: string;
  message: string;
  source: "agent";
};

function resend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  return apiKey ? new Resend(apiKey) : null;
}

function from(): string {
  return process.env.PRIJAVE_FROM || "NovaTeh Servis <onboarding@resend.dev>";
}

function founderTo(): string[] {
  return (process.env.AGENT_CONTACT_TO || process.env.PRIJAVE_TO || site.email)
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
}

function leadText(lead: AgentLead): string {
  return [
    `Izvor: AI agent (double opt-in potvrdjen)`,
    `Ime: ${lead.name}`,
    `Email: ${lead.email}`,
    `Telefon: ${lead.phone || "-"}`,
    `Uredjaj/usluga: ${lead.service}`,
    `Brend: ${lead.brand || "-"}`,
    `Adresa: ${lead.address || "-"}`,
    `Opis: ${lead.message}`,
  ].join("\n");
}

// Korak 1: potvrdni mejl korisniku (vlasniku adrese). Bez ovoga nista ne ide timu.
export async function sendAgentConfirmation(lead: AgentLead, confirmUrl: string): Promise<void> {
  const client = resend();
  if (!client) {
    console.warn("RESEND_API_KEY nije podesen, potvrdni mejl nije poslat.");
    return;
  }
  const { error } = await client.emails.send({
    from: from(),
    to: [lead.email],
    subject: `Potvrdite zahtev za servis - ${site.name}`,
    text: [
      `Zdravo ${lead.name},`,
      ``,
      `AI asistent je u vase ime poslao zahtev za servis ka ${site.name}.`,
      `Da bismo ga primili, potvrdite klikom na link ispod (ako niste vi, ignorisite mejl):`,
      ``,
      confirmUrl,
      ``,
      `Nikada ne trazimo lozinke ni podatke o placanju.`,
      `${site.name} - ${site.phoneDisplay}`,
    ].join("\n"),
  });
  if (error) throw new Error("Confirmation email failed");
}

// Korak 2 (posle potvrde): obavesti tim o novom lead-u.
export async function notifyFounder(lead: AgentLead): Promise<void> {
  const client = resend();
  if (!client) {
    console.warn("RESEND_API_KEY nije podesen, obavestenje timu nije poslato.");
    return;
  }
  const { error } = await client.emails.send({
    from: from(),
    to: founderTo(),
    replyTo: lead.email,
    subject: `Zahtev za servis (AI agent): ${lead.name}`,
    text: leadText(lead),
  });
  if (error) throw new Error("Founder notification failed");
}

// Korak 2b: potvrda korisniku da je zahtev prosledjen.
export async function sendAgentConfirmedReceipt(lead: AgentLead): Promise<void> {
  const client = resend();
  if (!client) return;
  await client.emails.send({
    from: from(),
    to: [lead.email],
    subject: `Zahtev je prosledjen - ${site.name}`,
    text: [
      `Zdravo ${lead.name},`,
      ``,
      `Potvrdili ste zahtev za servis. Prosledili smo ga timu ${site.name} i javicemo vam se u najkracem roku.`,
      `Ako je hitno, pozovite: ${site.phoneDisplay}.`,
    ].join("\n"),
  });
}
