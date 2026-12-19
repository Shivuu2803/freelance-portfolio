import type { Metadata } from "next";
import { DemoShell } from "@/components/DemoShell";
import { GymDemo } from "./GymDemo";

export const metadata: Metadata = {
  alternates: { canonical: "/demos/gym" },
  title: "Gym membership manager demo",
  description: "Interactive demo: track renewals, send WhatsApp reminders, renew by UPI or cash and check members in.",
};

export default function Page() {
  return (
    <DemoShell caseStudy="gym-membership" title="Gym membership manager">
      <GymDemo />
    </DemoShell>
  );
}
