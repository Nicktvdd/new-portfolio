import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export async function GET() {
  const fonts = join(process.cwd(), "cv/fonts");
  const [serif, sans] = await Promise.all([
    readFile(join(fonts, "InstrumentSerif-Regular.ttf")),
    readFile(join(fonts, "Geist-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #f8f4ea 0%, #f5e6c4 55%, #d7e3dc 100%)",
          color: "#1e2321",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 34, letterSpacing: -0.5 }}>
          {site.name}
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#c98a1e", marginLeft: 4, marginBottom: 9 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Instrument Serif", fontSize: 104, lineHeight: 1 }}>
          <div>You set the goal,</div>
          <div style={{ color: "#2f6a63" }}>I find the route.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#5f655b" }}>
          <span>Full-stack engineer · Founder of Tiny Tarrasque</span>
          <span>Helsinki</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
        { name: "Geist", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
