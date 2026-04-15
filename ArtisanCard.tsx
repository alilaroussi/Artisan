import { MapPin, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import StarRating from "./StarRating";
import { Badge } from "@/components/ui/badge";
import { Artisan, categories } from "@/data/mockData";

const ArtisanCard = ({ artisan }: { artisan: Artisan }) => {
  const cat = categories.find((c) => c.id === artisan.category);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="block bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="p-5 flex-1">
          <div className="flex items-center gap-4">
            <img
              src={artisan.photo}
              alt={artisan.name}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-card-foreground truncate">
                {artisan.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {artisan.location}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Badge variant="secondary" className="text-xs">
              {cat?.icon} {cat?.name}
            </Badge>
            <div className="flex items-center gap-1.5">
              <StarRating rating={artisan.rating} size={14} />
              <span className="text-sm font-medium text-card-foreground">
                {artisan.rating}
              </span>
              <span className="text-xs text-muted-foreground">
                ({artisan.reviewCount})
              </span>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {artisan.description}
          </p>
        </div>
        <div className="px-5 pb-4 pt-2 border-t border-border">
          <Link to={`/artisan/${artisan.id}`} className="w-full">
            <Button className="w-full" size="sm" variant="default">
              <Eye className="h-4 w-4 mr-2" />
              Voir détails
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtisanCard;
