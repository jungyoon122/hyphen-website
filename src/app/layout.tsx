import type { Metadata } from "next";
import { IBM_Plex_Mono, Noto_Sans_KR } from "next/font/google";
import AuthProvider from "@/components/AuthProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

// 글꼴: 본고딕(Noto Sans KR) + 영어 라벨용 IBM Plex Mono (인스타 게시물과 같은 느낌)
// next/font가 글꼴 파일을 사이트에 직접 넣어 줘서, 어느 기기에서든 똑같이 보여요.
const notoSansKr = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-noto", display: "swap", preload: false });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.affiliation}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.affiliation} ${site.name}입니다. 상시 모집 중!`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`h-full antialiased ${notoSansKr.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* 화면이 그려지기 전에, 지난번에 고른 다크/라이트 모드를 먼저 적용 (깜빡임 방지) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
