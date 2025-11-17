// import Image from "next/image";

interface BrandStripProps {
  size?: "sm" | "md";
  monochrome?: boolean;
  withLinks?: boolean;
  priority?: boolean;
}

export function BrandStrip({ 
  size = "md", 
  monochrome = false, 
  withLinks = true,
  priority = false 
}: BrandStripProps) {
  const heights = {
    sm: 28,
    md: 36
  };
  
  const height = heights[size];
  const ezsaWidth = Math.round(height * 3.2); // Mantener ratio original
  const sastiWidth = Math.round(height * 2.8); // Mantener ratio original
  
  const imageClasses = monochrome 
    ? "opacity-70 grayscale-[0.3] transition-opacity hover:opacity-90" 
    : "transition-opacity hover:opacity-90";

  const EzsaLogo = (
    <img
      src="/brand/ezsa.png"
      alt="EZSA — Sanidad Ambiental"
      width={ezsaWidth}
      height={height}
      className={imageClasses}
    />
  );

  const SastiLogo = (
    <img
      src="/brand/sasti.png"
      alt="GRUPO SASTI"
      width={sastiWidth}
      height={height}
      className={imageClasses}
    />
  );

  if (!withLinks) {
    return (
      <div className="flex items-center gap-4 sm:gap-6">
        {EzsaLogo}
        <div className="w-px h-6 bg-brand-gray-neutral/30" />
        {SastiLogo}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <a
        href="https://www.ezsa.es"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar sitio web de EZSA Sanidad Ambiental"
        title="EZSA — Sanidad Ambiental"
        className="block"
      >
        {EzsaLogo}
      </a>
      <div className="w-px h-6 bg-brand-gray-neutral/30" />
      <a
        href="https://www.gruposasti.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar sitio web de Grupo SASTI"
        title="GRUPO SASTI"
        className="block"
      >
        {SastiLogo}
      </a>
    </div>
  );
}