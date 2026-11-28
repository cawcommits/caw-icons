import { NextResponse } from "next/server";
import { ALL_ICONS } from "@/data/icons";
import { generateCdnCss } from "@/lib/icon-utils";

export async function GET() {
  const css = generateCdnCss(ALL_ICONS);

  return new NextResponse(css, {
    status: 200,
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}
