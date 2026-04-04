import { motion } from "framer-motion";
import { LogoBadge } from "./components/LogoBadge";

const shop = {
  name: "CBD Chaumont - Weed Land",
  shortName: "Weed Land",
  address: "4 Rue Victor Mariotte",
  locality: "52000 Chaumont, France",
  phoneDisplay: "+33 6 19 91 20 27",
  phoneHref: "tel:+33619912027",
  websiteLabel: "okiweed.com",
  websiteUrl: "https://www.okiweed.com",
  catalogUrl: "https://www.okiweed.com/collections/all",
  mapsProfileUrl: "https://maps.app.goo.gl/96w7MH5A5BQFsTsCA",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=4+Rue+Victor+Mariotte,+52000+Chaumont,+France",
  mapEmbedUrl:
    "https://www.google.com/maps?q=4+Rue+Victor+Mariotte,+52000+Chaumont,+France&z=16&output=embed",
};

const media = (name) => `${import.meta.env.BASE_URL}media/${name}`;

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const quickFacts = [
  {
    kicker: "Adresse",
    title: "Une boutique physique a Chaumont",
    text: "Le point de vente se trouve au 4 Rue Victor Mariotte, a quelques minutes du centre-ville.",
    actionLabel: "Obtenir l'itineraire",
    actionHref: shop.directionsUrl,
  },
  {
    kicker: "Contact",
    title: "Un numero direct pour la boutique",
    text: "Le telephone repertorie pour Weed Land est le +33 6 19 91 20 27.",
    actionLabel: "Appeler",
    actionHref: shop.phoneHref,
  },
  {
    kicker: "Site web",
    title: "Un catalogue en ligne lie a la boutique",
    text: "Le site okiweed.com permet de consulter l'offre en ligne et d'acceder aux produits.",
    actionLabel: "Visiter okiweed.com",
    actionHref: shop.websiteUrl,
  },
  {
    kicker: "Horaires",
    title: "A verifier avant de se deplacer",
    text: "Pour les horaires les plus recents, la fiche Google Maps reste le reflexe le plus fiable.",
    actionLabel: "Voir la fiche Google",
    actionHref: shop.mapsProfileUrl,
  },
];

const productFamilies = [
  {
    title: "Fleurs CBD",
    text: "Collection de fleurs disponible sur le catalogue Okiweed.",
    href: "https://www.okiweed.com/collections/fleurs-cbd",
  },
  {
    title: "Resines CBD",
    text: "Selection de resines visible en ligne sur Okiweed.",
    href: "https://www.okiweed.com/collections/resines-cbd",
  },
  {
    title: "Huiles CBD",
    text: "Gamme d'huiles repertoriee sur le site okiweed.com.",
    href: "https://www.okiweed.com/collections/huiles-cbd",
  },
  {
    title: "Pre-rolls CBD",
    text: "Rubrique dediee aux pre-rolls accessibles depuis le catalogue officiel.",
    href: "https://www.okiweed.com/collections/pre-rolls-cbd",
  },
];

const galleryItems = [
  {
    title: "Facade sur rue",
    text: "La devanture permet d'identifier rapidement la boutique depuis la rue Victor Mariotte.",
    image: media("maps-photo-1-storefront.jpg"),
    large: true,
  },
  {
    title: "Comptoir",
    text: "Vue interieure du point de vente.",
    image: media("maps-photo-5.jpg"),
  },
  {
    title: "Presentation des produits",
    text: "Photo prise dans la boutique.",
    image: media("maps-photo-2.jpg"),
  },
  {
    title: "Ambiance interieure",
    text: "Un apercu du lieu avant la visite.",
    image: media("maps-photo-4.jpg"),
  },
  {
    title: "Selection visible en magasin",
    text: "Une autre vue reelle de la boutique.",
    image: media("maps-photo-6.jpg"),
  },
];

const notes = [
  {
    title: "Informations limitees aux points utiles",
    text: "Cette page se concentre sur l'adresse, le telephone, les photos du lieu, Google Maps et le site web.",
  },
  {
    title: "Pas de promesse medicale",
    text: "Le contenu reste informatif et commercial. Il ne remplace pas un avis medical.",
  },
  {
    title: "Verification rapide avant la visite",
    text: "Horaires, affluence et eventuelles mises a jour sont a verifier sur Google Maps le jour meme.",
  },
];

const faqItems = [
  {
    question: "Ou se trouve Weed Land a Chaumont ?",
    answer: "La boutique est indiquee au 4 Rue Victor Mariotte, 52000 Chaumont, France.",
  },
  {
    question: "Comment contacter la boutique ?",
    answer: "Le numero repertorie pour la boutique est le +33 6 19 91 20 27.",
  },
  {
    question: "Ou consulter le catalogue en ligne ?",
    answer: "Le site okiweed.com permet de parcourir le catalogue et les principales familles de produits.",
  },
  {
    question: "Ou verifier les horaires les plus recents ?",
    answer: "La fiche Google Maps reste la source la plus pratique avant de vous deplacer.",
  },
  {
    question: "Le site donne-t-il des conseils medicaux ?",
    answer: "Non. La page sert a presenter la boutique et ses liens utiles, sans avis medical.",
  },
  {
    question: "Le CBD est-il autorise en France ?",
    answer:
      "Le CBD non medical est autorise en France dans le cadre reglementaire en vigueur. Cette page reste une vitrine d'information generale.",
  },
];

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="page-shell">
      <a className="skip-link" href="#content">
        Aller au contenu
      </a>

      <div className="page-glow glow-one" />
      <div className="page-glow glow-two" />

      <header className="site-header">
        <div className="section-shell header-inner">
          <a className="brand" href="#top" aria-label={shop.name}>
            <LogoBadge className="brand-badge" />
            <span className="brand-copy">
              <strong>{shop.shortName}</strong>
              <small>{shop.name}</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navigation principale">
            <a href="#shop">La boutique</a>
            <a href="#products">Catalogue</a>
            <a href="#gallery">Photos</a>
            <a href="#info">Infos</a>
            <a href="#visit">Visite</a>
          </nav>

          <div className="header-actions">
            <a
              className="button-link button-link--ghost"
              href={shop.mapsProfileUrl}
              target="_blank"
              rel="noreferrer"
            >
              Fiche Google
            </a>
            <a className="button-link" href={shop.phoneHref}>
              Appeler
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="hero section-shell" id="top">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-tag">Boutique CBD a Chaumont</div>
            <h1>Weed Land a Chaumont, dans une presentation plus premium et plus maitrisee.</h1>
            <p className="hero-lead">
              Adresse reelle, photos de la boutique, acces direct au catalogue Okiweed et liens de
              visite en un geste.
            </p>
            <p className="hero-text">
              L'interface prend un ton plus editorial et plus haut de gamme, tout en gardant les
              informations utiles au premier plan : l'adresse, le telephone, Google Maps et le site
              web.
            </p>

            <div className="hero-actions">
              <a className="button-link" href={shop.phoneHref}>
                Appeler la boutique
              </a>
              <a
                className="button-link button-link--ghost"
                href={shop.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Obtenir l'itineraire
              </a>
              <a
                className="button-link button-link--ghost"
                href={shop.websiteUrl}
                target="_blank"
                rel="noreferrer"
              >
                Voir le site web
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <span>Adresse</span>
                <strong>{shop.address}</strong>
                <small>{shop.locality}</small>
              </div>
              <div>
                <span>Telephone</span>
                <strong>{shop.phoneDisplay}</strong>
                <small>Contact direct de la boutique</small>
              </div>
              <div>
                <span>Horaires</span>
                <strong>A verifier en direct</strong>
                <small>Via Google Maps avant la visite</small>
              </div>
            </div>
          </motion.div>

          <motion.aside className="hero-card" {...reveal}>
            <div className="hero-image-wrap">
              <img
                src={media("maps-photo-1-storefront.jpg")}
                alt="Facade de la boutique Weed Land a Chaumont"
                decoding="async"
              />
              <div className="hero-plaque">
                <span>Chaumont</span>
                <strong>Weed Land</strong>
                <small>4 Rue Victor Mariotte</small>
              </div>
            </div>

            <div className="hero-card-copy">
              <div className="section-tag section-tag--soft">Repere rapide</div>
              <ul className="quick-list">
                <li>
                  <span>Telephone</span>
                  <a href={shop.phoneHref}>{shop.phoneDisplay}</a>
                </li>
                <li>
                  <span>Adresse</span>
                  <strong>
                    {shop.address}
                    <br />
                    {shop.locality}
                  </strong>
                </li>
                <li>
                  <span>Site web</span>
                  <a href={shop.websiteUrl} target="_blank" rel="noreferrer">
                    {shop.websiteLabel}
                  </a>
                </li>
                <li>
                  <span>Bon reflexe</span>
                  <a href={shop.mapsProfileUrl} target="_blank" rel="noreferrer">
                    Verifier la fiche Google avant de partir
                  </a>
                </li>
              </ul>
            </div>
          </motion.aside>
        </section>

        <section className="section-shell section-space" id="shop">
          <div className="section-head">
            <div className="section-tag">La boutique</div>
            <h2>Une adresse reelle, presentee avec plus de tenue.</h2>
            <p>
              La nouvelle composition laisse respirer l'information, avec davantage d'espace, une
              meilleure hierarchie et un ton plus soigne.
            </p>
          </div>

          <div className="info-grid">
            {quickFacts.map((item, index) => (
              <motion.article
                key={item.title}
                className="info-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <span className="card-index">0{index + 1}</span>
                <span className="card-kicker">{item.kicker}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a
                  className="text-link"
                  href={item.actionHref}
                  target={item.actionHref.startsWith("http") ? "_blank" : undefined}
                  rel={item.actionHref.startsWith("http") ? "noreferrer" : undefined}
                >
                  {item.actionLabel}
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell section-space" id="products">
          <div className="section-head">
            <div className="section-tag">Catalogue</div>
            <h2>Le catalogue est traite comme une selection, pas comme un mur de liens.</h2>
            <p>
              Chaque entree mene vers une famille de produits deja visible sur okiweed.com, dans une
              mise en page plus premium et plus lisible.
            </p>
          </div>

          <div className="products-grid">
            {productFamilies.map((item, index) => (
              <motion.article
                key={item.title}
                className="product-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <span className="card-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a className="text-link" href={item.href} target="_blank" rel="noreferrer">
                  Ouvrir la collection
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell section-space" id="gallery">
          <div className="section-head">
            <div className="section-tag">Photos reelles</div>
            <h2>Des images reelles, mises en scene avec plus de retenue.</h2>
            <p>
              Le lieu reste le sujet principal. La presentation le valorise simplement, sans
              surcharger l'experience.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <motion.figure
                key={item.title}
                className={`gallery-card ${item.large ? "gallery-card--large" : ""}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
              >
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                <figcaption>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <section className="section-shell section-space" id="info">
          <div className="dual-grid">
            <div>
              <div className="section-head section-head--compact">
                <div className="section-tag">Infos utiles</div>
                <h2>Un ton plus sobre, plus precis et plus premium.</h2>
                <p>
                  La page garde une lecture courte, mais avec un langage plus maitrise et une
                  presence visuelle plus statutaire.
                </p>
              </div>

              <div className="notes-grid">
                {notes.map((item, index) => (
                  <motion.article
                    key={item.title}
                    className="note-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: index * 0.06 }}
                  >
                    <span className="card-index">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </motion.article>
                ))}
              </div>
            </div>

            <div>
              <div className="section-head section-head--compact">
                <div className="section-tag">FAQ</div>
                <h2>Questions frequentes, sans surcharge visuelle.</h2>
              </div>

              <div className="faq-list">
                {faqItems.map((item) => (
                  <details key={item.question} className="faq-item">
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell section-space" id="visit">
          <div className="visit-layout">
            <motion.article className="visit-card" {...reveal}>
              <div className="section-tag">Preparer la visite</div>
              <h2>{shop.name}</h2>
              <p>
                La visite doit rester simple : appeler, ouvrir l'itineraire, consulter Google Maps
                ou rejoindre le catalogue en ligne en quelques secondes.
              </p>

              <ul className="visit-details">
                <li>
                  <span>Adresse</span>
                  <strong>
                    {shop.address}
                    <br />
                    {shop.locality}
                  </strong>
                </li>
                <li>
                  <span>Telephone</span>
                  <a href={shop.phoneHref}>{shop.phoneDisplay}</a>
                </li>
                <li>
                  <span>Site web</span>
                  <a href={shop.websiteUrl} target="_blank" rel="noreferrer">
                    {shop.websiteLabel}
                  </a>
                </li>
                <li>
                  <span>Horaires</span>
                  <strong>A verifier sur Google Maps</strong>
                </li>
              </ul>

              <div className="hero-actions">
                <a className="button-link" href={shop.phoneHref}>
                  Appeler
                </a>
                <a
                  className="button-link button-link--ghost"
                  href={shop.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Itineraire
                </a>
                <a
                  className="button-link button-link--ghost"
                  href={shop.catalogUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Catalogue en ligne
                </a>
              </div>
            </motion.article>

            <motion.article className="map-card" {...reveal}>
              <iframe
                title="Carte de la boutique Weed Land a Chaumont"
                src={shop.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-card-copy">
                <h3>Voir l'acces en un coup d'oeil</h3>
                <p>
                  La carte et la fiche Google donnent un point d'entree direct pour le trajet, les
                  horaires et les mises a jour du commerce.
                </p>
                <a
                  className="text-link"
                  href={shop.mapsProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ouvrir la fiche Google
                </a>
              </div>
            </motion.article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <div className="footer-brand">
            <LogoBadge className="footer-badge" />
            <div>
              <strong>{shop.name}</strong>
              <span>
                {shop.address}, {shop.locality}
              </span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#shop">La boutique</a>
            <a href="#products">Catalogue</a>
            <a href="#gallery">Photos</a>
            <a href="#info">Infos</a>
            <a href="#visit">Visite</a>
          </div>

          <div className="footer-note">
            <span>{year} Weed Land</span>
            <span>Vitrine locale, informations pratiques et commerciales.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
