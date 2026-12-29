export type LinkItem = {
  /** 클릭 수를 저장하는 키이자 /go/[id] 주소. 운영 중에는 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

// TODO: 보여 주기용 더미 값입니다. 실제 이름·소개·사진으로 교체하세요.
export const profile = {
  name: "김민석",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

// TODO: 보여 주기용 더미 주소입니다. 실제 링크로 교체하세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://velog.io" },
];
