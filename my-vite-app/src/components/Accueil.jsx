export default function Accueil() {
  return (
    <section id="accueil" className="accueil">
      <div className="accueil__image-wrap">
        <img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop"
          alt="Chambre de l'hôtel"
          className="accueil__image"
        />
      </div>

      <div className="accueil__text">
        <h2>À propos</h2>
        <p>
          Niché dans un univers d’art et de modernité, l’Hôtel Éclat vous invite à vivre une expérience unique où luxe et créativité se rencontrent. Chaque espace de l’hôtel est pensé comme une véritable galerie contemporaine.

Nos chambres élégantes offrent une atmosphère intime et sophistiquée, idéale pour un séjour inoubliable au cœur d’un cadre inspirant. L’Hôtel Éclat est bien plus qu’un lieu d’hébergement : c’est une immersion dans un monde où chaque détail est une œuvre d’art, entre prestige, innovation et bien-être.
        </p>
      </div>
    </section>
  );
}