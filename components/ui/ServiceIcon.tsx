import { BrainCircuit, Clapperboard, CodeXml, Gem, Megaphone, type LucideProps } from "lucide-react";
import type { ServiceIconKey } from "@/content/services";

const icons = {
  ai: BrainCircuit,
  web: CodeXml,
  branding: Gem,
  marketing: Megaphone,
  media: Clapperboard,
} satisfies Record<ServiceIconKey, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconKey } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} {...props} />;
}
