import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Advocate Depankar Chakraborty | Legal Counsel in Bangladesh",
    template: "%s | Advocate Depankar Chakraborty",
  },
  description:
    "Professional legal representation across civil, criminal, tax, and company matters in Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
