import { useState } from "react";
import { motion } from "framer-motion";
import { Category } from "@/data/mockData";
import CategoryDialog from "./CategoryDialog";
import { ArrowRight } from "lucide-react";

const CategoryCard = ({ category }: { category: Category }) => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        onClick={() => setDialogOpen(true)}
        className="cursor-pointer"
      >
        <div 
          className="flex flex-col items-center gap-3 p-6 rounded-lg border-2 border-transparent hover:border-white/30 hover:shadow-lg transition-all text-center group text-white relative overflow-hidden"
          style={{
            background: category.backgroundGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          {/* Decorative overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10">
            <span className="text-5xl block group-hover:scale-110 transition-transform group-hover:drop-shadow-lg">
              {category.icon}
            </span>
            <h3 className="font-display font-bold text-lg text-white mt-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              {category.name}
            </h3>
            <span className="text-sm text-white/80 block mt-1">
              {category.count} artisans
            </span>
            <div className="flex items-center justify-center gap-1 text-xs text-white font-medium mt-3 group-hover:gap-2 transition-all drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
              Voir plus
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        </div>
      </motion.div>

      <CategoryDialog
        category={category}
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
};

export default CategoryCard;
