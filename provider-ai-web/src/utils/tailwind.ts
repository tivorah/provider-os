const avatarToneClasses: Record<string, string> = {
  violet: "bg-[#e6f2ff] text-[#4e8bd0]",
  mint: "bg-[#e4f7ef] text-[#22805f]",
  amber: "bg-[#fff0dd] text-[#a86527]",
  rose: "bg-[#ffe8ed] text-[#b94e63]",
  blue: "bg-[#e5f2ff] text-[#3578b8]",
  slate: "bg-[#eceef2] text-[#657080]",
};

export const avatarToneClass = (tone: string) =>
  avatarToneClasses[tone] ?? avatarToneClasses.violet;
