import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "VulnTrack",
  description: "Track vulnerability remediation with clear ownership and evidence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
