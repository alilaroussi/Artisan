import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, BarChart3, Users, Star, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, services as mockServices } from "@/data/mockData";

interface DashService {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
}

const ArtisanDashboard = () => {
  const [myServices, setMyServices] = useState<DashService[]>(
    mockServices.slice(0, 3).map((s) => ({ id: s.id, title: s.title, description: s.description, price: s.price, category: s.category }))
  );
  const [editingService, setEditingService] = useState<DashService | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCat, setNewCat] = useState("plumbing");

  const stats = [
    { label: "Vues du profil", value: "1 247", icon: BarChart3 },
    { label: "Clients contactés", value: "38", icon: Users },
    { label: "Note moyenne", value: "4.8", icon: Star },
  ];

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    setMyServices([
      ...myServices,
      { id: `new-${Date.now()}`, title: newTitle, description: newDesc, price: Number(newPrice) || 0, category: newCat },
    ]);
    setNewTitle(""); setNewDesc(""); setNewPrice(""); setNewCat("plumbing");
  };

  const handleDelete = (id: string) => setMyServices(myServices.filter((s) => s.id !== id));

  const handleUpdate = () => {
    if (!editingService) return;
    setMyServices(myServices.map((s) => (s.id === editingService.id ? editingService : s)));
    setEditingService(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              Tableau de bord Artisan
            </h1>
            <Button variant="outline" size="icon"><Settings className="h-4 w-4" /></Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card rounded-lg border border-border p-5 flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* My services */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold text-card-foreground">Mes services</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button><Plus className="h-4 w-4 mr-2" /> Ajouter</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle className="font-display">Nouveau service</DialogTitle></DialogHeader>
                  <div className="space-y-4 mt-2">
                    <Input placeholder="Titre du service" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                    <Textarea placeholder="Description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
                    <Input placeholder="Prix (€)" type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
                    <Select value={newCat} onValueChange={setNewCat}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.icon} {c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Button className="w-full" onClick={handleAdd}>Créer le service</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {myServices.map((service) => (
                <div key={service.id} className="flex items-center justify-between bg-secondary/30 rounded-lg p-4">
                  <div>
                    <h3 className="font-medium text-card-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <span className="font-display font-bold text-primary">{service.price}€</span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => setEditingService({ ...service })}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader><DialogTitle className="font-display">Modifier le service</DialogTitle></DialogHeader>
                        {editingService && (
                          <div className="space-y-4 mt-2">
                            <Input value={editingService.title} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} />
                            <Textarea value={editingService.description} onChange={(e) => setEditingService({ ...editingService, description: e.target.value })} />
                            <Input type="number" value={editingService.price} onChange={(e) => setEditingService({ ...editingService, price: Number(e.target.value) })} />
                            <Button className="w-full" onClick={handleUpdate}>Enregistrer</Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(service.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ArtisanDashboard;
