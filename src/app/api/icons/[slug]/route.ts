import { NextRequest, NextResponse } from "next/server";
import { getIconBySlug } from "@/data/icons";
import { buildSvgString } from "@/lib/icon-utils";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug: rawSlug } = await context.params;
  const slug = rawSlug.replace(/\.svg$/i, "");
  const icon = getIconBySlug(slug);

  if (!icon) {
    return NextResponse.json(
      { error: `Icon "${slug}" not found.` },
      { status: 404 }
    );
  }

  const { searchParams } = new URL(request.url);
  const sizeParam = Number(searchParams.get("size"));
  const size =
    Number.isFinite(sizeParam) && sizeParam >= 8 && sizeParam <= 512
      ? sizeParam
      : 24;

  const colorParam = searchParams.get("color");
  const safeColor =
    colorParam && /^(#[0-9a-fA-F]{3,8}|currentColor|[a-zA-Z]+)$/.test(colorParam)
      ? colorParam
      : undefined;

  const strokeParam = Number(searchParams.get("strokeWidth"));
  const strokeWidth =
    Number.isFinite(strokeParam) && strokeParam >= 0.5 && strokeParam <= 4
      ? strokeParam
      : undefined;

  const svg = buildSvgString(icon, { size, color: safeColor, strokeWidth });

  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}
