
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Package, TrendingUp, Hash } from "lucide-react";
import type { Item } from "@/lib/types";

interface StatsOverviewProps {
  items: Item[];
}

export function StatsOverview({ items }: StatsOverviewProps) {
  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const uniqueTags = new Set(items.flatMap(item => item.tags)).size;

  const stats = [
    {
      label: "Total Items",
      value: totalItems,
      icon: Package,
      color: "text-primary",
    },
    {
      label: "Total Quantity",
      value: totalQuantity,
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      label: "Unique Categories",
      value: uniqueTags,
      icon: Hash,
      color: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6 flex items-center space-x-4">
            <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
