import { permanentRedirect } from "next/navigation";

export default function TroubleshootingPage() {
  permanentRedirect("/notes");
}
