import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SleepSync – Wearable Sleep Quality Optimizer",
  description: "Optimize sleep based on wearable device data. Personalized bedtime, temperature, and environment recommendations powered by your fitness tracker."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="50805dd9-0770-4fc9-bf05-f6c4d327fb7c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
