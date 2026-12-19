import type { Metadata } from "next";
import { DemoShell } from "@/components/DemoShell";
import { RestaurantDemo } from "./RestaurantDemo";

export const metadata: Metadata = {
  alternates: { canonical: "/demos/restaurant" },
  title: "Restaurant QR ordering demo",
  description: "Interactive demo: guests scan a table QR, order and pay by UPI, and the kitchen screen updates live.",
};

export default function Page() {
  return (
    <DemoShell caseStudy="restaurant-ordering" title="Restaurant QR ordering">
      <RestaurantDemo />
    </DemoShell>
  );
}
