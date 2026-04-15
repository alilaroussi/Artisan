import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { categories } from "@/data/mockData";

interface ServicesSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSubcategory: string | null;
  onSubcategoryChange: (subcategory: string | null) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  onClose?: () => void;
}

const ServicesSidebar = ({
  selectedCategory,
  onCategoryChange,
  selectedSubcategory,
  onSubcategoryChange,
  priceRange,
  onPriceChange,
  minRating,
  onMinRatingChange,
  onClose,
}: ServicesSidebarProps) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    selectedCategory,
  ]);

  const toggleCategory = (catId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(catId)
        ? prev.filter((id) => id !== catId)
        : [...prev, catId]
    );
  };

  const handleCategoryChange = (catId: string) => {
    onCategoryChange(catId);
    onSubcategoryChange(null);
  };

  const handleResetFilters = () => {
    onCategoryChange("all");
    onSubcategoryChange(null);
    onPriceChange([0, 1000]);
    onMinRatingChange(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full lg:w-64 bg-card border border-border rounded-lg p-6 h-fit sticky top-24"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-foreground text-lg">Filtres</h2>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h3 className="font-semibold text-foreground mb-4">Catégories</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="all-categories"
              checked={selectedCategory === "all"}
              onCheckedChange={() => handleCategoryChange("all")}
            />
            <Label
              htmlFor="all-categories"
              className="font-normal cursor-pointer text-sm"
            >
              Toutes les catégories
            </Label>
          </div>

          {categories.map((category) => (
            <div key={category.id}>
              <div
                onClick={() => toggleCategory(category.id)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 cursor-pointer transition-all gap-2"
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <Checkbox
                    id={category.id}
                    checked={selectedCategory === category.id}
                    onCheckedChange={() => handleCategoryChange(category.id)}
                  />
                  {/* Category icon with gradient background */}
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold text-white flex-shrink-0 drop-shadow-md"
                    style={{
                      background: category.backgroundGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    }}
                  >
                    {category.icon}
                  </div>
                  <Label
                    htmlFor={category.id}
                    className="font-normal cursor-pointer text-sm truncate text-foreground"
                  >
                    {category.name}
                  </Label>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform flex-shrink-0 ${
                    expandedCategories.includes(category.id) ? "rotate-180" : ""
                  }`}
                />
              </div>

              <AnimatePresence>
                {expandedCategories.includes(category.id) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-4 pl-4 border-l border-border/50 space-y-2 py-2"
                  >
                    {category.subcategories.map((subcat) => (
                      <div
                        key={subcat.id}
                        className="flex items-center space-x-2 group"
                      >
                        <Checkbox
                          id={subcat.id}
                          checked={
                            selectedCategory === category.id &&
                            selectedSubcategory === subcat.id
                          }
                          onCheckedChange={() => {
                            if (selectedCategory !== category.id) {
                              handleCategoryChange(category.id);
                            }
                            onSubcategoryChange(
                              selectedSubcategory === subcat.id
                                ? null
                                : subcat.id
                            );
                          }}
                        />
                        {/* Subcategory icon with gradient background */}
                        <div
                          className="w-6 h-6 rounded flex items-center justify-center text-xs text-white flex-shrink-0 drop-shadow-md group-hover:scale-110 transition-transform"
                          style={{
                            background: subcat.backgroundGradient || category.backgroundGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          }}
                        >
                          {subcat.icon || "📦"}
                        </div>
                        <Label
                          htmlFor={subcat.id}
                          className="font-normal cursor-pointer text-xs text-muted-foreground group-hover:text-foreground transition-colors truncate"
                        >
                          {subcat.name}
                        </Label>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8 pb-8 border-b border-border">
        <h3 className="font-semibold text-foreground mb-4">Prix</h3>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={onPriceChange}
            min={0}
            max={1000}
            step={10}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{priceRange[0]}€</span>
            <span>{priceRange[1]}€</span>
          </div>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="mb-8 pb-8 border-b border-border">
        <h3 className="font-semibold text-foreground mb-4">Note minimale</h3>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => onMinRatingChange(rating)}
              className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                minRating === rating
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {rating}+
            </button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <Button
        variant="outline"
        onClick={handleResetFilters}
        className="w-full"
      >
        Réinitialiser les filtres
      </Button>
    </motion.div>
  );
};

export default ServicesSidebar;
