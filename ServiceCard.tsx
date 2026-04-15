import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import StarRating from "./StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Service, categories } from "@/data/mockData";

const ServiceCard = ({ service }: { service: Service }) => {
  const cat = categories.find((c) => c.id === service.category);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
    >
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="text-xs">
            {cat?.icon} {cat?.name}
          </Badge>
          <span className="font-display font-bold text-primary text-lg">
            {service.price}€
          </span>
        </div>
        <h3 className="font-display font-semibold text-card-foreground mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
          {service.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <Link
            to={`/artisan/${service.artisanId}`}
            className="flex items-center gap-2 group"
          >
            <img
              src={service.artisanPhoto}
              alt={service.artisanName}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {service.artisanName}
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <StarRating rating={service.rating} size={12} />
            <span className="text-xs text-muted-foreground">
              ({service.reviewCount})
            </span>
          </div>
        </div>
        <Button className="w-full mt-4" asChild>
          <Link to={`/artisan/${service.artisanId}`}>
            <Eye className="h-4 w-4 mr-2" />
            Voir détails
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
