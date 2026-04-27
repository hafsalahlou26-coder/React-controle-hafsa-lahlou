import { useState } from "react";
import Header from "./components/Header";
import Accueil from "./components/Accueil";
import Services from "./components/Services";
import Chambres from "./components/Chambres";
import Contact from "./components/Contact";
import "./App.css";

// ── DATA (props passées aux composants) ────────────────────────────────────────

const servicesData = [
  { nom: "Spa", image: "" },
  { nom: "Restaurant", image: "" },
  { nom: "Wi-Fi", image: "" },
  { nom: "Piscine", image: "" },
  { nom: "Parking", image: "" },
  { nom: "Room Service", image: "" },
];

const chambresData = [
  {
    nom: "Suite Deluxe",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop",
    prix: "€160",
    description: "Vue sur la Seine, lit king-size, salle de bain marbre.",
  },
  {
    nom: "Chambre Standard",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop",
    prix: "€188",
    description: "Vue sur cour, lit king-size, salle de bain moderne.",
  },
  {
    nom: "Suite Familiale",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop",
    prix: "Free",
    description: "Vue sur le jardin, lit king-size, salle de bain marbre.",
  },
];

// ── APP ────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Accueil />
        <Services services={servicesData} />
        <Chambres chambres={chambresData} />
        <Contact />
      </main>
    </div>
  );
}