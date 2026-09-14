import { ProviderIntelligence as ProviderIntelligenceFeature } from "../features/intelligence/ProviderIntelligence";
import type { Page } from "../types";

export function ProviderIntelligence({ onClose, onNavigate }: { onClose: () => void; onNavigate: (page: Page) => void }) {
  return <ProviderIntelligenceFeature onClose={onClose} onNavigate={onNavigate} />;
}
