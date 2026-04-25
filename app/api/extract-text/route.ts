import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());

    let text = "";
    if (file.name.endsWith(".pdf")) {
      // Dynamic import to avoid SSR issues
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const pdfParse = require("pdf-parse");
      const data = await pdfParse(buffer);
      text = data.text;
    } else {
      text = buffer.toString("utf-8");
    }

    return NextResponse.json({ text: text.trim() });
  } catch (err) {
    console.error("Extract error:", err);
    return NextResponse.json({ error: "Failed to extract text" }, { status: 500 });
  }
}
