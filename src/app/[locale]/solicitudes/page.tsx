import { SolicitudesPanel } from "./solicitudes-panel";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
  title: "Solicitudes | Andrei Benedec",
  description: "Panel privado de solicitudes de contacto.",
  path: "/solicitudes",
  robots: { index: false, follow: false },
});

export default function SolicitudesPage() {
  return <SolicitudesPanel />;
}
