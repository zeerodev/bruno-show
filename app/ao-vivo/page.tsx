import type { Metadata } from "next";
import Live from "@/components/Live";

export const metadata: Metadata = {
  title: "Ao vivo — Bruno Aiub Show",
};

export default function AoVivoPage() {
  return <Live />;
}
