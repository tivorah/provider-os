import { Auth as AuthFeature } from "../features/auth/AuthFeature";

export function Auth({ onBack }: { onBack?: () => void }) {
  return <AuthFeature onBack={onBack} />;
}
