import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const description =
  "프론트엔드, 백엔드, AI를 차례로 배우며 요청이 오가는 흐름 전체를 이해하려는 백엔드 개발자 김단빈의 포트폴리오";

export const metadata: Metadata = {
  title: "김단빈 | 백엔드 개발자",
  description,
  // 카카오톡·슬랙에 주소를 붙였을 때 뜨는 미리보기
  openGraph: {
    title: "김단빈 | 백엔드 개발자",
    description,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
