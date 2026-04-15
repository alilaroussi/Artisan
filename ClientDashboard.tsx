import { motion } from "framer-motion";
import { Clock, MessageSquare, Star, User, Hammer } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarRating from "@/components/StarRating";
import { artisans, services } from "@/data/mockData";
import { toast } from "sonner";

const pastInteractions = [
  { artisan: artisans[0], service: services[0], date: "2024-03-15", status: "Terminé" },
  { artisan: artisans[1], service: services[2], date: "2024-02-28", status: "Terminé" },
  { artisan: artisans[4], service: services[7], date: "2024-03-20", status: "En cours" },
];

const ClientDashboard = () => {
  const navigate = useNavigate();

  const handleBecomeArtisan = () => {
    localStorage.setItem("artisan_role", "artisan");
    toast.success("Vous êtes maintenant artisan !");
    navigate("/dashboard/artisan");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
            Mon espace client
          </h1>

          {/* Quick stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: "Projets", value: "3", icon: Clock },
              { label: "Messages", value: "12", icon: MessageSquare },
              { label: "Avis laissés", value: "5", icon: Star },
            ].map((stat) => (
              <div key={stat.label} className="bg-card rounded-lg border border-border p-5 flex items-center gap-4">
                <div className="bg-teal-light p-3 rounded-lg">
                  <stat.icon className="h-5 w-5 text-teal" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Past interactions */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-xl font-display font-bold text-card-foreground mb-6">
              Historique des interactions
            </h2>
            <div className="space-y-4">
              {pastInteractions.map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-secondary/30 rounded-lg p-4">
                  <img src={item.artisan.photo} alt={item.artisan.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-card-foreground">{item.artisan.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        item.status === "En cours"
                          ? "bg-primary/10 text-primary"
                          : "bg-teal-light text-teal"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.service.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-primary">{item.service.price}€</span>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/artisan/${item.artisan.id}`}>Voir profil</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Become artisan CTA */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mt-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Hammer className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-display font-bold text-foreground">Vous êtes artisan ?</h3>
              <p className="text-sm text-muted-foreground">Proposez vos services et trouvez des clients près de chez vous.</p>
            </div>
            <Button onClick={handleBecomeArtisan}>
              Devenir Artisan
            </Button>
          </div>

          {/* Browse CTA */}
          <div className="text-center mt-8">
            <Button asChild size="lg" variant="outline">
              <Link to="/services">Trouver un artisan</Link>
            </Button>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ClientDashboard;
