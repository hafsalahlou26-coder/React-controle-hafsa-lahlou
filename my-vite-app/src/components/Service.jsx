// Icônes SVG pour chaque service
const ICONS = {
  Spa: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 10c4.478 0 8 3.522 8 8 0 1.105-.895 2-2 2H6c-1.105 0-2-.895-2-2 0-4.478 3.522-8 8-8z"/>
  <path d="M12 10V4"/>
  <path d="m4.93 10.93 4.24-4.24"/>
  <path d="m19.07 10.93-4.24-4.24"/>
</svg>
  ),
  Restaurant: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M18 20V4"/>
  <path d="M21 4H15V8a3 3 0 0 0 3 3 3 3 0 0 0 3-3V4Z"/>
  <path d="M8 4v16"/>
  <path d="M11 4H5V8a3 3 0 0 0 3 3 3 3 0 0 0 3-3V4Z"/>
</svg>
  ),
  "Wi-Fi": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
  <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
  <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
  <line x1="12" x2="12.01" y1="20" y2="20"/>
</svg>
  ),
  Piscine: (
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M2 6c.6.5 1.2 1 2.5 1C5.8 7 7 6 8 6c1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1 1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1"/>
  <path d="M2 12c.6.5 1.2 1 2.5 1 1.3 0 2.5-1 3.5-1 1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1 1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1"/>
  <path d="M2 18c.6.5 1.2 1 2.5 1 1.3 0 2.5-1 3.5-1 1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1 1.3 0 2.5 1 3.8 1 1.2 0 2.4-1 3.7-1"/>
</svg>
  ),
  Parking: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <rect width="18" height="18" x="3" y="3" rx="2"/>
  <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
</svg>
  ),
  "Room Service": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M2 18h20"/>
  <path d="M5 18a7 7 0 0 1 14 0"/>
  <path d="M12 11V7"/>
  <path d="M9 7h6"/>
</svg>
  ),
};

// Composant Service réutilisable – reçoit `nom` et `image` en props
export default function Service({ nom, image }) {
  return (
    <div className="service-card">
      <div className="service-card__icon">
        {ICONS[nom] || (
          <img src={image} alt={nom} className="service-card__img" />
        )}
      </div>
      <p className="service-card__nom">{nom}</p>
    </div>
  );
}