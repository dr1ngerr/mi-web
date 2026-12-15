import type { Metadata } from "next";
import { SolicitudesPanel } from "./solicitudes-panel";

export const metadata: Metadata = {
  title: "Solicitudes | Andrei Benedec",
  robots: { index: false, follow: false },
};

export default function SolicitudesPage() {
  return <SolicitudesPanel />;
}
