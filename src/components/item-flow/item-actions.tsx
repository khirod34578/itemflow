
"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, X } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { suggestItemTags } from "@/ai/flows/suggest-item-tags-flow";
import { Badge } from "@/components/ui/badge";
import type { Item } from "@/lib/types";

const itemSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  quantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
});

type ItemFormValues = z.infer<typeof itemSchema>;

interface ItemFormProps {
  item?: Item;
  isOpen: boolean;
  onClose: () => void;
}

export function ItemDialog({ item, isOpen, onClose }: ItemFormProps) {
  const { toast } = useToast();
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [currentTags, setCurrentTags] = useState<string[]>(item?.tags || []);

  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: item?.name || "",
      quantity: item?.quantity || 1,
      description: item?.description || "",
      tags: item?.tags || [],
    },
  });

  const handleSuggestTags = async () => {
    const name = form.getValues("name");
    const description = form.getValues("description") || "";

    if (!name) {
      toast({
        variant: "destructive",
        title: "Name required",
        description: "Please provide a name to generate suggestions.",
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestItemTags({ name, description });
      const newTags = Array.from(new Set([...currentTags, ...result.tags]));
      setCurrentTags(newTags);
      form.setValue("tags", newTags);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not generate tags at this moment.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    const filtered = currentTags.filter((t) => t !== tagToRemove);
    setCurrentTags(filtered);
    form.setValue("tags", filtered);
  };

  const onSubmit = async (values: ItemFormValues) => {
    try {
      if (item) {
        const itemRef = doc(db, "items", item.id);
        await updateDoc(itemRef, {
          ...values,
          updatedAt: Date.now(),
        });
        toast({ title: "Success", description: "Item updated successfully." });
      } else {
        await addDoc(collection(db, "items"), {
          ...values,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        toast({ title: "Success", description: "Item added to inventory." });
      }
      onClose();
      form.reset();
      setCurrentTags([]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong while saving.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{item ? "Edit Item" : "Add New Item"}</DialogTitle>
          <DialogDescription>
            {item ? "Modify the details of your existing item below." : "Enter the details for your new inventory item."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Wireless Mouse" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the item..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <FormLabel>Tags</FormLabel>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSuggestTags}
                  disabled={isSuggesting}
                  className="text-accent hover:text-accent/80 p-0 h-auto font-medium flex items-center gap-1.5"
                >
                  {isSuggesting ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Sparkles className="h-3 w-3" />
                  )}
                  Smart Suggest
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 min-h-[2.5rem] p-2 bg-muted/50 rounded-md">
                {currentTags.length === 0 ? (
                  <span className="text-xs text-muted-foreground italic">No tags added yet</span>
                ) : (
                  currentTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="px-2 py-1 flex items-center gap-1 bg-white text-primary border border-border"
                    >
                      {tag}
                      <X
                        className="h-3 w-3 cursor-pointer hover:text-destructive transition-colors"
                        onClick={() => removeTag(tag)}
                      />
                    </Badge>
                  ))
                )}
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="bg-accent hover:bg-accent/90">
                {item ? "Update Item" : "Add Item"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
