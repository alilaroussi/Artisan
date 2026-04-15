import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-warm-900 text-warm-100 mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🛠️</span>
            <span className="font-display text-xl font-bold">
              Arti<span className="text-primary">San</span>
            </span>
          </div>
          <p className="text-warm-200 text-sm leading-relaxed">
            La plateforme qui connecte artisans qualifiés et clients exigeants pour des projets réussis.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Explorer</h4>
          <div className="flex flex-col gap-2 text-sm text-warm-200">
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/" className="hover:text-primary transition-colors">Catégories</Link>
            <Link to="/" className="hover:text-primary transition-colors">Artisans</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Entreprise</h4>
          <div className="flex flex-col gap-2 text-sm text-warm-200">
            <span className="cursor-pointer hover:text-primary transition-colors">À propos</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Contact</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Blog</span>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Légal</h4>
          <div className="flex flex-col gap-2 text-sm text-warm-200">
            <span className="cursor-pointer hover:text-primary transition-colors">CGU</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Confidentialité</span>
            <span className="cursor-pointer hover:text-primary transition-colors">Cookies</span>
          </div>
        </div>
      </div>
      <div className="border-t border-warm-800 mt-8 pt-6 text-center text-sm text-warm-200">
        © 2024 ArtiSan. Tous droits réservés.
      </div>
    </div>
  </footer>
);

export default Footer;
