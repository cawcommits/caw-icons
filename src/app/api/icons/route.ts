import { NextRequest, NextResponse } from "next/server";
import { ALL_ICONS, CATEGORIES } from "@/data/icons";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.trim().toLowerCase();

  let icons = ALL_ICONS;
  if (category && category !== "all") {
    icons = icons.filter((i) => i.category === category);
  }
  if (q) {
    icons = icons.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.slug.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q)) ||
        i.meta?.iso?.toLowerCase().includes(q) ||
        i.meta?.country?.toLowerCase().includes(q)
    );
  }

  return NextResponse.json(
    {
      name: "CAW Icons",
      version: "1.0.0",
      total: icons.length,
      categories: CATEGORIES,
      icons: icons.map((icon) => ({
        slug: icon.slug,
        name: icon.name,
        category: icon.category,
        tags: icon.tags,
        fillMode: icon.fillMode,
        meta: icon.meta ?? null,
        svgUrl: `/api/icons/${icon.slug}`,
        className: `caw caw-${icon.slug}`,
        faClassName: `fa-caw fa-${icon.slug}`,
      })),
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
