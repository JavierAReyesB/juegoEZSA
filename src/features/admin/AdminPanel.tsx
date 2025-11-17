import { useState, useEffect } from "react";
import { Database, Loader2 } from "lucide-react";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useData } from "@/data/context/DataContext";
import type { ContentPack } from "@/domain/types";

export function AdminPanel() {
  const adapter = useData();
  const [packs, setPacks] = useState<ContentPack[] | null>(null);
  const [busy, setBusy] = useState(false);
  
  useEffect(() => { 
    adapter.loadContentPacks().then(setPacks); 
  }, [adapter]);

  const importJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; 
    if (!file) return;
    setBusy(true);
    try {
      const text = await file.text();
      const parsed: ContentPack[] = JSON.parse(text);
      await adapter.saveContentPacks?.(parsed);
      setPacks(parsed);
    } catch (error) {
      console.error("Failed to import JSON:", error);
    } finally {
      setBusy(false);
    }
  };

  const exportJSON = async () => {
    const data = JSON.stringify(packs, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; 
    a.download = "contentpacks.json"; 
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetDemo = async () => {
    setBusy(true);
    try {
      await adapter.resetDemo?.();
      const fresh = await adapter.loadContentPacks();
      setPacks(fresh);
    } catch (error) {
      console.error("Failed to reset demo:", error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <SectionTitle icon={Database} title="Administración de Contenidos" subtitle="Importa/Exporta tu banco de lecciones (JSON)" />
      <div className="flex flex-wrap items-center gap-3">
        <Input type="file" accept="application/json" onChange={importJSON} />
        <Button variant="secondary" onClick={exportJSON}>Exportar JSON</Button>
        <Button variant="destructive" onClick={resetDemo}>Reiniciar demo</Button>
        {busy && <Loader2 className="w-4 h-4 animate-spin"/>}
      </div>
      <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
        {packs?.map((p) => (
          <Card key={p.id} className="p-4 bg-white/70 backdrop-blur border shadow">
            <div className="font-semibold">{p.name} <span className="text-xs text-slate-500">v{p.version}</span></div>
            <div className="text-sm text-slate-600">{p.lessons.length} lecciones</div>
          </Card>
        ))}
      </div>
      <div className="text-xs text-slate-500">Formato esperado: Array de ContentPack (id, name, version, lessons[] con questions[]).</div>
    </div>
  );
}