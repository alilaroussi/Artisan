import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtisanCard from "@/components/ArtisanCard";
import CategoryCard from "@/components/CategoryCard";
import BackgroundCarousel from "@/components/BackgroundCarousel";
import { artisans, categories } from "@/data/mockData";

const Index = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const featured = artisans.filter((a) => a.featured);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/services?q=${encodeURIComponent(search)}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-black py-20 md:py-28">
        {/* Background carousel */}
        <BackgroundCarousel artisans={artisans} />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 z-5" />

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-glow rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-warm-50 leading-tight mb-6">
              Trouvez l'artisan{" "}
              <span className="text-primary">idéal</span> près de chez vous
            </h1>
            <p className="text-lg text-warm-200 mb-8 max-w-xl mx-auto">
              Plombiers, menuisiers, peintres… Des professionnels vérifiés pour
              tous vos projets.
            </p>
            <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un service ou un artisan..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-12 bg-card text-card-foreground border-0"
                />
              </div>
              <Button type="submit" size="lg" className="h-12 px-6">
                Rechercher
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Catégories populaires
            </h2>
            <Button
              variant="ghost"
              className="text-primary"
              onClick={() => navigate("/services")}
            >
              Voir tout <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Artisans */}
      <section className="bg-secondary/40 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Artisans en vedette
              </h2>
              <Button
                variant="ghost"
                className="text-primary"
                onClick={() => navigate("/services")}
              >
                Voir tout <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featured.map((artisan) => (
                <ArtisanCard key={artisan.id} artisan={artisan} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 30px 60px rgba(255, 154, 68, 0.4)"
          }}
          transition={{ 
            type: "spring", 
            stiffness: 300,
            damping: 30
          }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-amber-glow rounded-2xl p-10 md:p-14 relative overflow-hidden cursor-pointer"
        >
          {/* Animated gradient overlay on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />

          <div className="relative z-10">
            <motion.h2 
              className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Vous êtes artisan ?
            </motion.h2>
            <motion.p 
              className="text-primary-foreground/80 mb-6 max-w-md mx-auto"
              whileHover={{ opacity: 1 }}
              initial={{ opacity: 0.8 }}
            >
              Rejoignez notre plateforme et développez votre activité en touchant de
              nouveaux clients.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="inline-block"
            >
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate("/auth?tab=signup")}
                className="relative shadow-lg hover:shadow-2xl transition-shadow duration-300"
                style={{
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)"
                }}
              >
                {/* Glow effect on button */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/0 rounded-lg opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative">Créer mon profil artisan</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
