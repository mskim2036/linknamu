import type { LinkItem } from "@/data/site";

export default function LinkCard({ link }: { link: LinkItem }) {
  // next/link는 프리페치로 클릭 수를 부풀릴 수 있어 일반 <a>를 사용합니다.
  return (
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-line bg-card px-5 py-4 text-center font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
    </a>
  );
}
