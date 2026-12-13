import type { ReactNode } from "react";
import "./globals.css";

// The <html> element lives in app/[locale]/layout.tsx so that `lang` and
// `dir` follow the active language.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
