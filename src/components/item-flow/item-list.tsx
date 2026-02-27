
"use client";

import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Package, Search, Tag as TagIcon, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ItemDialog } from "./item-actions";
import { StatsOverview } from "./stats-overview";
import { Input } from "@/components/ui/input";
import type { Item } from "@/lib/types";

export function ItemList() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedItems = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Item[];
      setItems(fetchedItems);
      setLoading(false);
    }, (error) => {
      console.error("Firestore sync error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteDoc(doc(db, "items", id));
        toast({ title: "Deleted", description: "Item removed from inventory." });
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Could not delete item." });
      }
    }
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
        <p className="text-muted-foreground font-medium animate-pulse">Syncing Inventory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StatsOverview items={items} />

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, description or tags..." 
            className="pl-10 bg-white border-none shadow-sm focus-visible:ring-accent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button onClick={() => setIsAddOpen(true)} className="bg-accent hover:bg-accent/90 w-full sm:w-auto shadow-sm">
          <Plus className="h-4 w-4 mr-2" />
          New Item
        </Button>
      </div>

      {filteredItems.length === 0 ? (
        <Card className="border-dashed border-2 bg-transparent">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-muted p-4 rounded-full mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No items found</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">
              {searchTerm ? "No results match your search criteria." : "Start by adding your first item to the inventory list."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group border-none shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in-up">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-bold font-headline leading-tight">{item.name}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground font-medium">
                      <Package className="h-3.5 w-3.5 mr-1.5 text-accent" />
                      Qty: {item.quantity}
                    </div>
                  </div>
                  <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:text-accent"
                      onClick={() => setEditingItem(item)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:text-destructive"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                  {item.description || "No description provided."}
                </p>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2 pt-0">
                {item.tags && item.tags.length > 0 ? (
                  item.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-muted/30 text-[10px] uppercase tracking-wider font-bold">
                      <TagIcon className="h-2.5 w-2.5 mr-1" />
                      {tag}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground/50 italic">No tags</span>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <ItemDialog 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)} 
      />

      {editingItem && (
        <ItemDialog 
          item={editingItem} 
          isOpen={!!editingItem} 
          onClose={() => setEditingItem(null)} 
        />
      )}
    </div>
  );
}
