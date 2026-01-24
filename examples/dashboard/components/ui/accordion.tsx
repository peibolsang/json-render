"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { type ComponentRenderProps } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Accordion({ element }: ComponentRenderProps) {
  const { type, collapsible, items, className } = element.props as {
    type?: "single" | "multiple" | null;
    collapsible?: boolean | null;
    items?: Array<{ value: string; title: string; content: string }> | null;
    className?: string | null;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <AccordionPrimitive.Root
      type={type ?? "single"}
      collapsible={collapsible ?? true}
      className={cn("w-full", className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.value}
          value={item.value}
          className="border-b"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline">
              {item.title}
              <ChevronDown className="h-4 w-4 transition-transform duration-200 data-[state=open]:rotate-180" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pb-4 pt-0 text-muted-foreground">
              {item.content}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
