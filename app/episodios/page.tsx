import type { Metadata } from "next";
import Catalog from "@/components/Catalog";

export const metadata: Metadata = {
  title: "Episódios — Bruno Aiub Show",
};

export default function EpisodiosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 pb-24 sm:px-8">
      <p className="kicker reveal d1 text-ember">Catálogo completo</p>
      <h1 className="display reveal d2 mt-2 text-4xl sm:text-5xl">
        Todos os <span className="text-ember">episódios</span>
      </h1>
      <div className="reveal d3">
        <Catalog />
      </div>
    </div>
  );
}
