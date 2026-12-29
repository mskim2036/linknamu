import { after, type NextRequest } from "next/server";
import { links } from "@/data/site";
import { recordClick } from "@/lib/clicks";

export async function GET(request: NextRequest, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = links.find((item) => item.id === id);
  if (!link) return new Response("존재하지 않는 링크입니다.", { status: 404 });

  // HEAD 요청(링크 미리보기 봇 등)은 클릭으로 세지 않습니다.
  if (request.method === "GET") after(() => recordClick(link.id));

  return new Response(null, {
    status: 307,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
