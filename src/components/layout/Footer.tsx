"use client";

export function Footer() {
  return (
    <footer className="border-t border-border/20">
      <div className="max-w-[1120px] mx-auto w-full px-4 md:px-6 py-6">
        <div className="flex flex-col items-center gap-3 text-center">
          {/* Logo de Avanzadi */}
          <div className="flex items-center justify-center">
            <img
              src="/brand/avanzadiLogo.png"
              alt="Avanzadi"
              className="h-6 sm:h-8 w-auto object-contain"
            />
          </div>
          
          {/* Texto copyright */}
          <div className="text-xs text-muted-foreground">
            Desarrollado por Avanzadi – © {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}