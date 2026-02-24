import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { QuizProvider } from "./providers/quizProvider";
import { AuthProvider } from "./providers/authProvider";
import { App } from "antd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Countries Quiz",
  description:
    "A quiz app to test your knowledge of countries and their capitals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <App>
          <AuthProvider>
            <QuizProvider>
              <AntdRegistry>{children}</AntdRegistry>
            </QuizProvider>
          </AuthProvider>
        </App>
      </body>
    </html>
  );
}
