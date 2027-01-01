import type { ReactNode } from "react";
import { Detail } from "@/components/legal/legal-document";
import { LegalHeader } from "@/components/legal/legal-header";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalHeader updated={<Detail name="launchDate" />} />
      {children}
    </>
  );
}
