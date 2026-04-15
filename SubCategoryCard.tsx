import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SubCategory } from "@/data/mockData";

const SubCategoryCard = ({ subcategory, categoryId }: { subcategory: SubCategory; categoryId: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Link
      to={`/services?category=${categoryId}&subcategory=${subcategory.id}`}
      className="block p-3 bg-background rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/40 transition-all text-center group"
    >
      <p className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
        {subcategory.name}
      </p>
    </Link>
  </motion.div>
);

export default SubCategoryCard;
