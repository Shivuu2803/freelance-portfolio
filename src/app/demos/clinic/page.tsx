import type { Metadata } from "next";
import { DemoShell } from "@/components/DemoShell";
import { ClinicDemo } from "./ClinicDemo";

export const metadata: Metadata = {
  alternates: { canonical: "/demos/clinic" },
  title: "Clinic booking demo",
  description: "Interactive demo: online booking, deposit payments and WhatsApp confirmations for a dental clinic.",
};

export default function Page() {
  return (
    <DemoShell caseStudy="clinic-booking" title="Clinic booking & payments">
      <ClinicDemo />
    </DemoShell>
  );
}
