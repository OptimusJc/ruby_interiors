"use client";

import type { Attribute, Category } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter, X } from "lucide-react";
import { cn } from "@/utils/classname";
import { useState } from "react";

type AsideFacetedSearchProps = {
  categories?: Category[];
  attributes: Attribute[];
  appliedFilters: Record<string, any[]>;
  onFilterChange: (filters: Record<string, any[]>) => void;
  className?: string;
};

function FilterContent({
  categories,
  attributes,
  appliedFilters,
  onFilterChange,
  onClose,
}: AsideFacetedSearchProps & { onClose?: () => void }) {
  const activeCategory = appliedFilters?.category?.[0] || null;

  const handleCategoryChange = (categoryName: string) => {
    const newFilters = { ...(appliedFilters ?? {}) };

    if (categoryName === activeCategory) {
      delete newFilters.category;
    } else {
      newFilters.category = [categoryName];
    }

    onFilterChange(newFilters);
  };

  const handleAttributeChange = (
    filterKey: string,
    value: string,
    checked: boolean,
  ) => {
    const newFilters = { ...appliedFilters };
    const currentValues = newFilters[filterKey] || [];

    if (checked) {
      newFilters[filterKey] = [...currentValues, value];
    } else {
      newFilters[filterKey] = currentValues.filter((v) => v !== value);
    }

    if (newFilters[filterKey].length === 0) {
      delete newFilters[filterKey];
    }

    onFilterChange(newFilters);
  };

  const handleResetFilters = () => {
    onFilterChange({});
  };

  const displayCategories = categories || [
    { id: "cat_01", name: "Wallpapers" },
    { id: "cat_03", name: "Wall Murals" },
    { id: "cat_02", name: "Window Blinds" },
    { id: "cat_05", name: "Window Films" },
    { id: "cat_04", name: "Carpets" },
  ];

  const totalFiltersApplied = Object.keys(appliedFilters)?.filter(
    (key) => key !== "category",
  ).length;

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 lg:p-6 border-b bg-gradient-to-r from-red-50 to-white sticky top-0 bg-background z-10">
        <div className="flex items-center gap-2">
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden mr-2"
            >
              <X className="h-6 w-6" />
            </Button>
          )}
          <h3 className="text-lg font-bold text-gray-900">Filters</h3>
          {totalFiltersApplied > 0 && (
            <span className="bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {totalFiltersApplied}
            </span>
          )}
        </div>
        <Button
          variant="link"
          className="p-0 h-auto text-sm text-red-700 hover:text-red-800 font-semibold"
          onClick={handleResetFilters}
        >
          Reset All
        </Button>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 h-[calc(100vh-140px)] lg:h-[calc(100vh-200px)]">
        <div className="p-4 lg:p-6 space-y-6">
          {/* Categories Section */}
          <div>
            <h4 className="font-bold text-base mb-4 text-gray-900 pb-2 border-b">
              Categories
            </h4>
            <div className="space-y-2">
              {displayCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.name)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium flex items-center justify-between group",
                    activeCategory === category.name
                      ? "bg-red-700 text-white shadow-md"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm active:bg-gray-200",
                  )}
                >
                  <span>{category.name}</span>
                  {activeCategory === category.name && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Attributes Section */}
          <div>
            <h4 className="font-bold text-base mb-4 text-gray-900 pb-2 border-b">
              Attributes
            </h4>
            <Accordion type="multiple" className="w-full space-y-2">
              {attributes.map((attribute) => (
                <AccordionItem
                  key={attribute.id}
                  value={attribute.id}
                  className="border rounded-lg px-3 bg-gray-50"
                >
                  <AccordionTrigger className="font-semibold text-sm py-3 hover:no-underline">
                    <div className="flex items-center gap-2">
                      <span>{attribute.name}</span>
                      {appliedFilters[attribute.name.toLowerCase()]?.length >
                        0 && (
                        <span className="bg-red-700 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                          {appliedFilters[attribute.name.toLowerCase()].length}
                        </span>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-3">
                    <div className="grid gap-y-3">
                      {attribute.values.map((value) => (
                        <div
                          key={value}
                          className="flex items-center space-x-2 hover:bg-white/50 p-1.5 rounded transition-colors"
                        >
                          <Checkbox
                            id={`attr-${attribute.id}-${value}`}
                            checked={
                              appliedFilters[
                                attribute.name.toLowerCase()
                              ]?.includes(value) || false
                            }
                            onCheckedChange={(checked) =>
                              handleAttributeChange(
                                attribute.name.toLowerCase(),
                                value,
                                !!checked,
                              )
                            }
                            className="data-[state=checked]:bg-red-700 data-[state=checked]:border-red-700"
                          />
                          <Label
                            htmlFor={`attr-${attribute.id}-${value}`}
                            className="font-normal text-sm text-gray-700 leading-tight cursor-pointer flex-1"
                          >
                            {value}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </ScrollArea>

      {/* Mobile Footer - Apply Button */}
      {onClose && (
        <div className="p-4 border-t sticky bottom-0 bg-background z-10 lg:hidden">
          <Button
            className="w-full bg-red-700 hover:bg-red-800"
            size="lg"
            onClick={onClose}
          >
            Apply Filters
            {totalFiltersApplied > 0 && ` (${totalFiltersApplied})`}
          </Button>
        </div>
      )}
    </>
  );
}

export default function AsideFacetedSearch({
  categories,
  attributes,
  appliedFilters,
  onFilterChange,
  className,
}: AsideFacetedSearchProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalFiltersApplied = Object.keys(appliedFilters)?.filter(
    (key) => key !== "category",
  ).length;

  return (
    <>
      {/* Mobile Trigger Button */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="lg"
            className="lg:hidden fixed bottom-6 right-6 z-50 shadow-lg bg-red-700 text-white hover:bg-red-800 hover:text-white rounded-full h-14 w-14 p-0"
          >
            <div className="relative">
              <Filter className="h-6 w-6" />
              {totalFiltersApplied > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-red-700 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalFiltersApplied}
                </span>
              )}
            </div>
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          <FilterContent
            categories={categories}
            attributes={attributes}
            appliedFilters={appliedFilters}
            onFilterChange={onFilterChange}
            onClose={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:block w-full max-w-xs bg-white rounded-lg shadow-sm border overflow-hidden sticky top-4",
          className,
        )}
      >
        <FilterContent
          categories={categories}
          attributes={attributes}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
        />
      </aside>
    </>
  );
}
