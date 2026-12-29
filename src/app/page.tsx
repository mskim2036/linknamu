import LinkCard from "@/component/LinkCard";
import Profile from "@/component/Profile";
import { links, profile } from "@/data/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-12 sm:py-20">
      <Profile {...profile} />
      <nav aria-label="링크 목록" className="mt-8">
        <ul className="flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
