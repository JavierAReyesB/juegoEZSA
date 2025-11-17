interface BrandHeaderProps {
  size?: "sm" | "md";
  monochrome?: boolean;
}

export function BrandHeader({ 
  size = "md", 
  monochrome = false 
}: BrandHeaderProps) {
  const heights = {
    sm: 28,
    md: 36
  };
  
  const height = heights[size];
  const ezsaWidth = Math.round(height * 3.2);
  const sastiWidth = Math.round(height * 2.8);
  
  const imageClasses = monochrome 
    ? "opacity-70 grayscale-[0.3] transition-opacity hover:opacity-90" 
    : "transition-opacity hover:opacity-90";

  return (
    <div className="flex justify-between items-center w-full px-3 md:px-6 lg:px-10 py-2">
      <a
        href="https://www.ezsa.es"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar sitio web de EZSA Sanidad Ambiental"
        className="block"
      >
        <img
          src="/brand/ezsa.png"
          alt="EZSA — Sanidad Ambiental"
          width={ezsaWidth}
          height={height}
          className={imageClasses}
        />
      </a>
      
      <a
        href="https://www.gruposasti.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar sitio web de Grupo SASTI"
        className="block"
      >
        <img
          src="/brand/sasti.png"
          alt="GRUPO SASTI"
          width={sastiWidth}
          height={height}
          className={imageClasses}
        />
      </a>
    </div>
  );
}