export function BackgroundDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-20 bg-gradient-to-br from-brand-blue-pastel/60 via-brand-blue-light/40 to-brand-green-pastel/60"/>
      <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-15 bg-gradient-to-br from-brand-green-mint/50 via-brand-blue-pastel/50 to-brand-green-pastel/50"/>
    </div>
  );
}