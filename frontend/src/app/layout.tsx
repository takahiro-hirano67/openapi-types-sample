import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "書籍一覧",
  description: "FastAPI の API を型付きで呼ぶサンプル",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
