export const PROVIDER_ACCENTS: Record<string, string> = {
  umobile: "#c94a0a",
  unifi: "#b85c00",
  celcomdigi: "#0b63ce",
  maxis: "#007a5e",
  yes: "#6d28d9",
  hotlink: "#c8103a",
  tunetalk: "#b45309",
  onexox: "#0f766e",
  time: "#c81e3a",
  viewqwest: "#1d4ed8",
  eastel: "#0758a8",
  vibe: "#6d28d9",
  redone: "#b91c2e",
  beone: "#0369a1",
  cmlink: "#9f1239",
  tonewow: "#be185d",
  hellosim: "#15803d",
  life: "#047857",
};

export function providerAccent(provider: { id: string; color: string }): string {
  return PROVIDER_ACCENTS[provider.id] ?? provider.color;
}

export const PICK_GRADIENTS = [
  "linear-gradient(135deg, #003f8f 0%, #0070d5 45%, #38bdf8 100%)",
  "linear-gradient(135deg, #3b0764 0%, #7c3aed 50%, #d946ef 100%)",
  "linear-gradient(135deg, #064e3b 0%, #0d9488 50%, #38bdf8 100%)",
  "linear-gradient(135deg, #7f1d1d 0%, #e11d48 50%, #fb923c 100%)",
];
