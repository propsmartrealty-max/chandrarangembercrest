interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<{ meta?: { last_row_id?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface LeadPayload {
  name?: string;
  phone?: string;
  email?: string;
  configuration?: string;
  visitDate?: string;
  source?: string;
}

const ENQUIRY_EMAIL = 'propsmartrealty@gmail.com';
const ENQUIRY_WHATSAPP = '917744009295';

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as LeadPayload;
    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const configuration = (body.configuration || 'General Inquiry').trim();
    const visitDate = (body.visitDate || '').trim();
    const source = (body.source || 'website').trim();

    if (!name || phone.replace(/\D/g, '').length < 10 || !email.includes('@')) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please provide valid name, 10-digit phone, and email.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    let leadId: number | null = null;
    if (context.env.DB) {
      const result = await context.env.DB.prepare(
        'INSERT INTO leads (name, phone, email, configuration, visit_date, source) VALUES (?, ?, ?, ?, ?, ?)'
      )
        .bind(name, phone, email, configuration, visitDate, source)
        .run();
      leadId = result.meta?.last_row_id ?? null;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        id: leadId,
        recipientEmail: ENQUIRY_EMAIL,
        whatsapp: ENQUIRY_WHATSAPP,
      }),
      {
        status: 201,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Unable to process inquiry.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
