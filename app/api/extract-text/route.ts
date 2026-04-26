import { NextRequest, NextResponse } from "next/server";
import { inflateSync, gunzipSync } from "zlib";

export const runtime = "nodejs";

function extractPDFText(buffer: Buffer): string {
  const raw = buffer.toString("binary");
  const texts: string[] = [];

  // Find all compressed streams and decompress with zlib
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match;

  while ((match = streamRegex.exec(raw)) !== null) {
    try {
      const streamData = Buffer.from(match[1], "binary");
      let decompressed: Buffer;
      try {
        decompressed = inflateSync(streamData);
      } catch {
        try {
          decompressed = gunzipSync(streamData);
        } catch {
          continue;
        }
      }

      const content = decompressed.toString("utf-8");

      // Extract text from PDF content stream operators: (text) Tj / [(text)] TJ
      const parenMatches = content.match(/\(([^)\\]|\\.)*\)/g) ?? [];
      for (const m of parenMatches) {
        const t = m
          .slice(1, -1)
          .replace(/\\n/g, " ")
          .replace(/\\r/g, " ")
          .replace(/\\\\/g, "\\")
          .replace(/\\([()])/g, "$1")
          .trim();
        if (t.length > 1 && /[a-zA-Z]/.test(t)) texts.push(t);
      }
    } catch {
      // skip unreadable streams
    }
  }

  return texts.join(" ").replace(/\s+/g, " ").trim();
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const text = extractPDFText(buffer);

    // Sanity check: if less than 20% of chars are letters, it's likely still garbage
    const letterRatio = (text.match(/[a-zA-Z]/g) ?? []).length / (text.length || 1);
    if (!text || letterRatio < 0.2) {
      return NextResponse.json(
        { error: "PDF uses compressed encoding — please paste your text directly into the box" },
        { status: 422 }
      );
    }

    return NextResponse.json({ text });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Extract error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
