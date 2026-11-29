import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Place Coiffeur | Haarschnitt und Bart in Orpund",
  description: "One Place Coiffeur am Kirchweg 2 in Orpund. Herrenhaarschnitt, Bart, Augenbrauen und Kinderhaarschnitte. Termin online reservieren.",
  icons: {
      icon: [{ url: "/clean-browser-logo.png?v=6", type: "image/png", sizes: "1254x1254" }],
      shortcut: [{ url: "/clean-browser-logo.png?v=6", type: "image/png", sizes: "1254x1254" }],
      apple: [{ url: "/clean-browser-logo.png?v=6", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <html lang="de"><head><link rel="icon" href="/clean-browser-logo.png?v=6" type="image/png" /><link rel="shortcut icon" href="/clean-browser-logo.png?v=6" type="image/png" /><link rel="icon" href="/favicon.ico?v=6" type="image/x-icon" sizes="32x32" /></head><body>{children}</body></html>;
}
