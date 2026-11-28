import { NextResponse } from "next/server";
import { ALL_ICONS } from "@/data/icons";
import { generateCdnCss } from "@/lib/icon-utils";

const CACHED_CDN_CSS = generateCdnCss(ALL_ICONS);

export async function GET() {
  return new NextResponse(CACHED_CDN_CSS, {
    status: 200,
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}
