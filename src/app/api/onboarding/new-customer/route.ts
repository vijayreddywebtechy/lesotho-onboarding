import { NextResponse } from "next/server";
import https from "https";
import http from "http";

const DEFAULT_API_URL =
  "https://testmobilebanking.standardbank.co.za:45505";

/** POST xmlBody to url, bypassing TLS certificate validation (test endpoints). */
function postXml(url: string, xmlBody: string): Promise<{ status: number; text: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const isHttps = parsed.protocol === "https:";
    const port = parsed.port
      ? Number(parsed.port)
      : isHttps
        ? 443
        : 80;

    const options: https.RequestOptions = {
      hostname: parsed.hostname,
      port,
      path: parsed.pathname + parsed.search,
      method: "POST",
      headers: {
        "Content-Type": "application/xml",
        Accept: "application/xml",
        "Content-Length": Buffer.byteLength(xmlBody),
      },
      rejectUnauthorized: false,
    };

    const transport = isHttps ? https : http;
    const req = transport.request(options, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (chunk: Buffer) => chunks.push(chunk));
      res.on("end", () => {
        resolve({
          status: res.statusCode ?? 0,
          text: Buffer.concat(chunks).toString("utf8"),
        });
      });
    });

    req.on("error", reject);
    req.write(xmlBody);
    req.end();
  });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("xml")) {
    return NextResponse.json(
      { error: "Expected Content-Type: application/xml" },
      { status: 415 },
    );
  }

  let xmlBody: string;
  try {
    xmlBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Failed to read request body" }, { status: 400 });
  }

  if (!xmlBody.trim()) {
    return NextResponse.json({ error: "Empty XML body" }, { status: 400 });
  }

  const url = process.env.ONBOARDING_API_URL?.trim() || DEFAULT_API_URL;

  let status: number;
  let text: string;
  try {
    ({ status, text } = await postXml(url, xmlBody));
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: message }, { status: 502 });
  }

  if (status < 200 || status >= 300) {
    return NextResponse.json(
      {
        error: "Onboarding service returned an error",
        status,
        details: text.slice(0, 4000),
      },
      { status: 502 },
    );
  }

  const cifMatch = text.match(/<CIF[^>]*>([^<]+)<\/CIF>/i);
  const referenceMatch = text.match(
    /<(?:Reference|CIF_Number|CIFNumber)[^>]*>([^<]+)<\//i,
  );
  const referenceNumber =
    cifMatch?.[1]?.trim() ||
    referenceMatch?.[1]?.trim() ||
    undefined;

  return NextResponse.json({ ok: true, referenceNumber });
}
