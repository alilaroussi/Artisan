import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Grid3X3, List, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ServicesSidebar from "@/components/ServicesSidebar";
import { services, categories } from "@/data/mockData";

const ServicesPage = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const initialQ = searchParams.get("q") || "";

  const [search, setSearch] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [subcategory, setSubcategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [minRating, setMinRating] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...services];
    
    // Filter by category
    if (category !== "all") {
      result = result.filter((s) => s.category === category);
    }
    
    // Filter by subcategory (optional)
    if (subcategory) {
      result = result.filter((s) => s.category === category);
    }
    
    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.artisanName.toLowerCase().includes(q)
      );
    }
    
    // Filter by price range
    result = result.filter((s) => s.price >= priceRange[0] && s.price <= priceRange[1]);
    
    // Filter by minimum rating
    result = result.filter((s) => s.rating >= minRating);
    
    // Sort
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [category, subcategory, search, sortBy, priceRange, minRating]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-6"
        >
          {/* Sidebar */}
          <div className="hidden lg:block">
            <ServicesSidebar
              selectedCategory={category}
              onCategoryChange={setCategory}
              selectedSubcategory={subcategory}
              onSubcategoryChange={setSubcategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              minRating={minRating}
              onMinRatingChange={setMinRating}
            />
          </div>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
          )}

          {sidebarOpen && (
            <div className="fixed left-0 top-0 h-screen w-72 z-50 overflow-y-auto lg:hidden">
              <ServicesSidebar
                selectedCategory={category}
                onCategoryChange={setCategory}
                selectedSubcategory={subcategory}
                onSubcategoryChange={setSubcategory}
                priceRange={priceRange}
                onPriceChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                onClose={() => setSidebarOpen(false)}
              />
            </div>
          )}

          {/* Main content */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-display font-bold text-foreground mb-6">Services</h1>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Input
                  placeholder="Rechercher..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="sm:max-w-xs"
                />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="sm:w-48">
                    <SelectValue placeholder="Trier par" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Meilleures notes</SelectItem>
                    <SelectItem value="price-asc">Prix croissant</SelectItem>
                    <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-1 ml-auto">
                  <Button
                    variant="outline"
                    size="icon"
                    className="lg:hidden"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                  >
                    <Menu className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg">Aucun service trouvé</p>
                <p className="text-sm mt-1">Essayez d'élargir vos critères de recherche</p>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                }
              >
                {filtered.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
