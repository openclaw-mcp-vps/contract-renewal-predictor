import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Renewal Predictor — Predict Which B2B Contracts Won't Renew",
  description: "Analyzes contract usage, support tickets, and payment patterns to predict renewal likelihood. Built for SaaS companies and B2B service providers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2aaba19b-e613-4dfe-a307-142717c808bf"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
