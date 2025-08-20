import type { Metadata } from "next";
import "./globals.css";

/**
 * Application metadata and root layout for SSR.
 * Ensures consistent HTML structure for server-rendered app.
 */
export const metadata: Metadata = {
  title: "Tic Tac Toe",
  description: "Play Tic-Tac-Toe against a friend or an AI!",
};

// PUBLIC_INTERFACE
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
