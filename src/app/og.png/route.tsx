import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

// Same contour paths as Contours.tsx, so the share image reads like the homepage hero.
const contours = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 900" width="1200" height="630" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="rgba(47,106,99,0.16)" stroke-width="1.6"><path d="M760 60 C 900 20, 1120 70, 1180 180 S 1100 400, 940 380 S 700 300, 720 190 S 700 90, 760 60 Z"/><path d="M790 100 C 900 70, 1080 110, 1120 190 S 1060 340, 940 335 S 760 280, 770 200 S 750 120, 790 100 Z"/><path d="M820 140 C 900 120, 1030 150, 1060 200 S 1010 295, 935 292 S 815 258, 815 205 S 800 155, 820 140 Z"/><path d="M860 175 C 920 165, 990 185, 1000 210 S 970 255, 930 252 S 865 235, 865 210 Z"/><path d="M-40 560 C 120 500, 300 520, 420 600 S 520 760, 380 800 S 100 780, 20 700 S -120 600, -40 560 Z"/><path d="M0 590 C 130 545, 280 560, 380 620 S 450 740, 350 765 S 120 745, 50 680 S -60 615, 0 590 Z"/><path d="M50 620 C 150 590, 260 600, 330 640 S 380 720, 310 732 S 150 715, 90 668 S 20 635, 50 620 Z"/></g></svg>`;

export async function GET() {
  const fonts = join(process.cwd(), "cv/fonts");
  const assets = join(process.cwd(), "src/app/og.png/assets");
  const [serif, sans, hand, portrait] = await Promise.all([
    readFile(join(fonts, "InstrumentSerif-Regular.ttf")),
    readFile(join(fonts, "Geist-Medium.ttf")),
    readFile(join(assets, "Caveat.ttf")),
    readFile(join(assets, "portrait.png")),
  ]);
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;
  const contourSrc = `data:image/svg+xml;base64,${Buffer.from(contours).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#f8f4ea", color: "#1e2321", fontFamily: "Geist" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={contourSrc} width={1200} height={630} alt="" style={{ position: "absolute", left: 0, top: 0 }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 720 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, color: "#8a5a0e" }}>60.17° N, 24.94° E · HELSINKI</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Caveat", fontSize: 54, color: "#2f6a63", transform: "rotate(-2deg)", marginBottom: 8 }}>
              hei, I&apos;m Nick
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Instrument Serif", fontSize: 96, lineHeight: 1 }}>
              <div>You set the goal,</div>
              <div style={{ color: "#2f6a63" }}>I find the route.</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "flex-end", fontSize: 30, color: "#1e2321" }}>
              {site.name}
              <div style={{ width: 9, height: 9, borderRadius: 999, background: "#c98a1e", marginLeft: 4, marginBottom: 8 }} />
            </div>
            <div style={{ display: "flex", fontSize: 24, color: "#5f655b" }}>Full-stack engineer · Founder of Tiny Tarrasque</div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 72,
            bottom: 0,
            width: 380,
            height: 500,
            display: "flex",
            overflow: "hidden",
            borderTopLeftRadius: 190,
            borderTopRightRadius: 190,
            background: "linear-gradient(135deg, #42706a 0%, #96925c 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portraitSrc} width={399} height={557} alt="" style={{ position: "absolute", left: -10, top: 30 }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
        { name: "Geist", data: sans, weight: 500, style: "normal" },
        { name: "Caveat", data: hand, weight: 400, style: "normal" },
      ],
    },
  );
}
