import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Category } from "@/data/mockData";
import { X } from "lucide-react";

const CategoryDialog = ({ category, isOpen, onClose }: { category: Category | null, isOpen: boolean, onClose: () => void }) => {
  if (!category) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div 
            className="flex items-center gap-3 p-4 rounded-lg text-white -mx-6 -mt-6 mb-4"
            style={{
              background: category.backgroundGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <span className="text-4xl drop-shadow-lg">{category.icon}</span>
            <DialogTitle className="text-2xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">{category.name}</DialogTitle>
          </div>
        </DialogHeader>

        <div className="py-6">
          <p className="text-sm text-muted-foreground mb-6">
            Choisissez une sous-catégorie pour voir les services disponibles
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {category.subcategories.map((subcat, index) => (
              <motion.div
                key={subcat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/services?category=${category.id}&subcategory=${subcat.id}`}
                  onClick={onClose}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg border-2 border-transparent hover:border-white/30 transition-all group cursor-pointer text-white relative overflow-hidden h-full justify-center"
                  style={{
                    background: subcat.backgroundGradient || category.backgroundGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <span className="text-4xl drop-shadow-lg group-hover:scale-110 transition-transform relative z-10">
                    {subcat.icon || "📦"}
                  </span>
                  <p className="text-sm font-medium text-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] relative z-10">
                    {subcat.name}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryDialog;
