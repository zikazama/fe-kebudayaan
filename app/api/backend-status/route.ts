import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type BackendStatus = {
  url: string;
  ok: boolean;
  status: number | null;
  latencyMs: number | null;
  error: string | null;
};

async function checkBackend(baseUrl: string, healthPath: string): Promise<BackendStatus> {
  const url = `${baseUrl}${healthPath}`;
  const startedAt = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    });
    return {
      url,
      ok: response.ok,
      status: response.status,
      latencyMs: Date.now() - startedAt,
      error: response.ok ? null : `HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      url,
      ok: false,
      status: null,
      latencyMs: null,
      error: error instanceof Error ? error.message : 'Koneksi gagal',
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const contentBaseUrl = process.env.CONTENT_API_URL ?? 'http://localhost:8001';
  const eventsBaseUrl = process.env.EVENTS_API_URL ?? 'http://localhost:8002';

  const [content, events] = await Promise.all([
    checkBackend(contentBaseUrl, '/api/content/health/'),
    checkBackend(eventsBaseUrl, '/api/events/health/'),
  ]);

  return NextResponse.json(
    {
      ok: content.ok && events.ok,
      content,
      events,
    },
    { status: content.ok && events.ok ? 200 : 503 },
  );
}
