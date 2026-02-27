
import { ItemList } from "@/components/item-flow/item-list";
import { Package } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-12 flex flex-col items-center sm:items-start text-center sm:text-left gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary rounded-2xl shadow-lg">
            <Package className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-primary font-headline">ItemFlow</h1>
            <p className="text-muted-foreground font-medium">Real-time Inventory Management</p>
          </div>
        </div>
        <div className="w-16 h-1 bg-accent rounded-full mt-2" />
      </header>

      <main>
        <ItemList />
      </main>

      <footer className="mt-20 py-8 border-t text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} ItemFlow. Minimalist Design by Expert UX.</p>
      </footer>
    </div>
  );
}
