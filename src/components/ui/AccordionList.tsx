"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { AccordionItem } from "@/data/fleet-and-services";
import { BevelBadge } from "./BevelBadge";

interface AccordionListProps {
  items: AccordionItem[];
  dark?: boolean;
  defaultOpenIndex?: number;
}

export function AccordionList({
  items,
  dark = false,
  defaultOpenIndex = 0,
}: AccordionListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div
      className={`divide-y ${
        dark ? "divide-white/15 border-y border-white/15" : "divide-[#141414]/15 border-y border-[#141414]/15"
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `accordion-panel-${item.id}`;
        const triggerId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer min-h-[56px]"
            >
              <span className="flex items-center gap-4 min-w-0">
                {item.index && (
                  <span
                    className={`font-mono-tech text-xs font-medium tracking-wider shrink-0 ${
                      isOpen
                        ? "text-[#E44620]"
                        : dark
                          ? "text-[#A19994]"
                          : "text-[#665F5B]"
                    }`}
                  >
                    {item.index}
                  </span>
                )}
                <span
                  className={`font-display text-lg sm:text-xl font-semibold transition-colors ${
                    dark
                      ? "text-white group-hover:text-[#E44620]"
                      : "text-[#141414] group-hover:text-[#E44620]"
                  }`}
                >
                  {item.title}
                </span>
                {item.tag && (
                  <span className="hidden sm:inline-flex">
                    <BevelBadge variant={dark ? "outline-dark" : "outline-light"}>
                      {item.tag}
                    </BevelBadge>
                  </span>
                )}
              </span>

              <span
                className={`w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-[#E44620] text-white"
                    : dark
                      ? "bg-white/10 text-white group-hover:bg-white/20"
                      : "bg-[#141414]/5 text-[#141414] group-hover:bg-[#141414]/10"
                }`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                    item.index ? "pl-8" : ""
                  } ${dark ? "text-[#C9C4C0]" : "text-[#4D4744]"}`}
                >
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
