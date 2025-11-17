interface TagProps {
  text: string;
  variant?: 'default' | 'compliance' | 'soporte' | 'producto' | 'general';
}

export function Tag({ text, variant = 'default' }: TagProps) {
  const variants = {
    default: "bg-brand-blue-light text-brand-text-dark border-brand-blue-pastel-dark",
    compliance: "bg-brand-blue-pastel text-brand-text-dark border-brand-blue-pastel-dark",
    soporte: "bg-brand-blue-light text-brand-text-dark border-brand-blue-light-dark", 
    producto: "bg-brand-green-pastel text-brand-text-dark border-brand-green-pastel-dark",
    general: "bg-brand-green-mint text-brand-text-dark border-brand-green-mint-dark"
  };

  return (
    <span className={`text-xs px-2 py-1 rounded-full border transition-colors ${variants[variant]}`}>
      {text}
    </span>
  );
}