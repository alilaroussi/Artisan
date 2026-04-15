import { useParams, Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarRating from "@/components/StarRating";
import ReviewSection from "@/components/ReviewSection";
import { artisans, categories, reviews } from "@/data/mockData";

const ArtisanProfile = () => {
  const { id } = useParams();
  const artisan = artisans.find((a) => a.id === id);

  if (!artisan) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-muted-foreground mb-4">Artisan non trouvé</p>
            <Button asChild><Link to="/">Retour</Link></Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const cat = categories.find((c) => c.id === artisan.category);
  const artisanReviews = reviews.filter((r) => r.artisanId === artisan.id);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Retour
          </Link>

          {/* Profile header */}
          <div className="bg-card rounded-xl border border-border p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={artisan.photo}
                alt={artisan.name}
                className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover ring-4 ring-primary/10"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-card-foreground">
                    {artisan.name}
                  </h1>
                  <Badge className="bg-primary/10 text-primary border-0">
                    {cat?.icon} {cat?.name}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4" /> {artisan.location}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <StarRating rating={artisan.rating} size={20} />
                  <span className="font-semibold text-card-foreground">{artisan.rating}</span>
                  <span className="text-sm text-muted-foreground">({artisan.reviewCount} avis)</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{artisan.description}</p>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="mt-4" size="lg">
                      <Mail className="h-4 w-4 mr-2" /> Contacter
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-display">Contacter {artisan.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-2">
                      <Input placeholder="Votre nom" />
                      <Input placeholder="Votre email" type="email" />
                      <Input placeholder="Votre téléphone" type="tel" />
                      <Textarea placeholder="Décrivez votre projet..." rows={4} />
                      <Button className="w-full">Envoyer le message</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="mb-8">
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Services proposés ({artisan.services.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {artisan.services.map((service) => (
                <div key={service.id} className="bg-card rounded-lg border border-border p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-card-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                  </div>
                  <span className="font-display font-bold text-primary text-lg ml-4 whitespace-nowrap">
                    {service.price}€
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <ReviewSection reviews={artisanReviews} />
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ArtisanProfile;
