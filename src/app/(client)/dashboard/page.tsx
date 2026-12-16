"use client";

import "./dashboard.css";

import { useEffect, useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type Theme = "light" | "dark";

const products: Product[] = [
  {
    id: 1,
    name: "Pizza Margherita",
    description: "Tomates fraîches, mozzarella et basilic.",
    price: 8000,
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    badge: "Populaire",
  },
  {
    id: 2,
    name: "Spaghetti Carbonara",
    description: "Pâtes italiennes, crème et parmesan.",
    price: 7500,
    category: "Pâtes",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
  },
  {
    id: 3,
    name: "Pizza Pepperoni",
    description: "Mozzarella fondante et pepperoni.",
    price: 10000,
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
    badge: "Best-seller",
  },
  {
    id: 4,
    name: "Lasagnes Italiennes",
    description: "Lasagnes généreuses à la sauce maison.",
    price: 9000,
    category: "Pâtes",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800",
  },
  {
    id: 5,
    name: "Poulet à l’italienne",
    description: "Poulet tendre accompagné de sa garniture.",
    price: 10000,
    category: "Viandes",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
  },
  {
    id: 6,
    name: "Tiramisu",
    description: "Dessert italien au café et mascarpone.",
    price: 5000,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
  },
  {
    id: 7,
    name: "Panna Cotta",
    description: "Crème italienne délicate et onctueuse.",
    price: 4000,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
  },
  {
    id: 8,
    name: "Jus naturel",
    description: "Jus frais préparé avec des fruits de saison.",
    price: 2000,
    category: "Boissons",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
  },
];

const categories = [
  "Tout",
  "Pizzas",
  "Pâtes",
  "Viandes",
  "Desserts",
  "Boissons",
];

const formatPrice = (price: number) =>
  `${price.toLocaleString("fr-FR")} FC`;

export default function DashboardPage() {
  const [theme, setTheme] = useState<Theme>("light");
  const [themeLoaded, setThemeLoaded] = useState(false);

  const [activeCategory, setActiveCategory] = useState("Tout");
  const [search, setSearch] = useState("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  // Récupérer le thème enregistré
  useEffect(() => {
    const savedTheme = localStorage.getItem("affamees-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }

    setThemeLoaded(true);
  }, []);

  // Sauvegarder le thème
  useEffect(() => {
    if (!themeLoaded) return;

    localStorage.setItem("affamees-theme", theme);
  }, [theme, themeLoaded]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  // Récupérer le panier
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("affamees-cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          const validCart: CartItem[] = parsedCart.flatMap(
            (item: unknown) => {
              if (!item || typeof item !== "object") return [];

              const savedItem = item as {
                product?: { id?: number };
                quantity?: number;
              };

              const productId = Number(savedItem.product?.id);
              const quantity = Number(savedItem.quantity);

              const product = products.find(
                (current) => current.id === productId
              );

              if (
                !product ||
                !Number.isInteger(quantity) ||
                quantity <= 0
              ) {
                return [];
              }

              return [{ product, quantity }];
            }
          );

          setCart(validCart);
        }
      }
    } catch (error) {
      console.error("Erreur panier :", error);
      localStorage.removeItem("affamees-cart");
    } finally {
      setCartLoaded(true);
    }
  }, []);

  // Sauvegarder le panier
  useEffect(() => {
    if (!cartLoaded) return;

    localStorage.setItem("affamees-cart", JSON.stringify(cart));
  }, [cart, cartLoaded]);

  const validCart = useMemo(
    () =>
      cart.filter(
        (item) =>
          item?.product &&
          typeof item.quantity === "number" &&
          item.quantity > 0
      ),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "Tout" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const totalItems = validCart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = validCart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  const addToCart = (product: Product) => {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { product, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((previous) =>
      previous.filter((item) => item.product.id !== productId)
    );
  };

  const clearCart = () => setCart([]);

  const goToMenu = () => {
    document
      .getElementById("restaurant-menu")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const goHome = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckout = () => {
    if (validCart.length === 0) {
      alert("Votre panier est vide.");
      return;
    }

    alert(
      "Votre panier est prêt. La connexion au système de commande et de paiement sera ajoutée dans la prochaine étape."
    );
  };

  return (
    <main
      className="restaurant-app"
      data-theme={theme}
    >
      {/* NAVIGATION DESKTOP */}
      <aside className="restaurant-sidebar">
        <div className="restaurant-brand">
          <img
            src="/logo-affamees-italie.webp"
            alt="Les Affamées d’Italie"
            className="restaurant-brand-logo"
          />
        </div>

        <div className="sidebar-label">MENU PRINCIPAL</div>

        <nav className="sidebar-navigation">
          <button
            className="sidebar-link active"
            type="button"
            onClick={goHome}
          >
            <span className="nav-icon">⌂</span>
            <span>Accueil</span>
          </button>

          <button
            className="sidebar-link"
            type="button"
            onClick={goToMenu}
          >
            <span className="nav-icon">☷</span>
            <span>Notre menu</span>
          </button>

          <button
            className="sidebar-link"
            type="button"
            onClick={() => setCartOpen(true)}
          >
            <span className="nav-icon">♧</span>
            <span>Mon panier</span>

            {totalItems > 0 && (
              <span className="sidebar-badge">{totalItems}</span>
            )}
          </button>
        </nav>

        <div className="sidebar-promo">
          <span className="promo-icon">✦</span>
          <h3>Un voyage en Italie</h3>
          <p>Découvrez le plaisir des saveurs authentiques.</p>
          <button type="button" onClick={goToMenu}>
            Explorer le menu
          </button>
        </div>

        <div className="sidebar-bottom">
          <span>LES AFFAMÉES D’ITALIE</span>
          <p>La passion de la cuisine italienne.</p>
        </div>
      </aside>

      {/* CONTENU */}
      <section className="restaurant-main">
        {/* HEADER */}
        <header className="restaurant-header">
          <div className="mobile-brand">
            <img
              src="/logo-affamees-italie.webp"
              alt="Les Affamées d’Italie"
              className="mobile-brand-logo"
            />
          </div>

          <div className="header-title">
            <span className="header-overline">
              BENVENUTO CHEZ NOUS
            </span>
            <h2>Bonjour et bienvenue !</h2>
            <p>Une expérience gourmande vous attend.</p>
          </div>

          <div className="header-actions">
            <button
              className="theme-toggle desktop-theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label="Changer de thème"
            >
              <span>{theme === "light" ? "☾" : "☀"}</span>
              <span>{theme === "light" ? "Mode sombre" : "Mode clair"}</span>
            </button>

            <button
              className="header-cart-button"
              type="button"
              onClick={() => setCartOpen(true)}
            >
              <span>♧</span>
              <span>Mon panier</span>

              {totalItems > 0 && (
                <strong>{totalItems}</strong>
              )}
            </button>
          </div>
        </header>

        {/* BANNIÈRE */}
        <section className="welcome-banner">
          <div className="welcome-content">
            <span className="welcome-eyebrow">
              <span>✦</span> LA DOLCE VITA
            </span>

            <h1>
              Le goût de l’Italie,
              <br />
              <em>chez vous.</em>
            </h1>

            <p>
              Des saveurs authentiques, des recettes généreuses
              et le plaisir de bien manger.
            </p>

            <button type="button" onClick={goToMenu}>
              Découvrir notre menu
              <span>→</span>
            </button>
          </div>

          <div className="banner-decoration">ITALIA</div>
        </section>

        {/* MENU */}
        <section className="menu-section" id="restaurant-menu">
          <div className="menu-heading">
            <div>
              <span className="section-eyebrow">NOTRE SÉLECTION</span>
              <h2>Un menu plein de saveurs</h2>
              <p>Choisissez vos plats préférés.</p>
            </div>

            <div className="menu-count">
              <strong>{filteredProducts.length}</strong>
              <span>plats disponibles</span>
            </div>
          </div>

          {/* RECHERCHE */}
          <div className="header-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Rechercher un plat..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Effacer la recherche"
              >
                ×
              </button>
            )}
          </div>

          {/* CATÉGORIES */}
          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUITS */}
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />

                    {product.badge && (
                      <span className="product-badge">
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      className="quick-add"
                      onClick={() => addToCart(product)}
                      aria-label={`Ajouter ${product.name} au panier`}
                    >
                      +
                    </button>
                  </div>

                  <div className="product-information">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <div className="product-footer">
                      <strong>{formatPrice(product.price)}</strong>

                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                      >
                        Ajouter <span>+</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-products">
                <span>⌕</span>
                <h3>Aucun plat trouvé</h3>
                <p>Essayez une autre recherche ou catégorie.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("Tout");
                  }}
                >
                  Réinitialiser
                </button>
              </div>
            )}
          </div>
        </section>

        <footer className="restaurant-footer">
          <p>
            © {new Date().getFullYear()} Les Affamées d’Italie.
            Tous droits réservés.
          </p>
          <span>Fait avec passion ♥</span>
        </footer>
      </section>

      {/* PANIER FLOTTANT */}
      {totalItems > 0 && !cartOpen && (
        <button
          type="button"
          className="floating-cart"
          onClick={() => setCartOpen(true)}
        >
          <span className="floating-cart-icon">♧</span>
          <span>{totalItems} article(s)</span>
          <strong>{formatPrice(totalPrice)}</strong>
          <span>→</span>
        </button>
      )}

      {/* NAVIGATION MOBILE */}
      <nav className="mobile-bottom-nav">
        <button type="button" onClick={goHome}>
          <span className="mobile-nav-icon">⌂</span>
          <small>Accueil</small>
        </button>

        <button type="button" onClick={goToMenu}>
          <span className="mobile-nav-icon">☷</span>
          <small>Menu</small>
        </button>

        <button
          type="button"
          className="mobile-cart-nav"
          onClick={() => setCartOpen(true)}
        >
          <span className="mobile-nav-icon">
            ♧
            {totalItems > 0 && (
              <i>{totalItems}</i>
            )}
          </span>
          <small>Panier</small>
        </button>

        <button type="button" onClick={toggleTheme}>
          <span className="mobile-nav-icon">
            {theme === "light" ? "☾" : "☀"}
          </span>
          <small>{theme === "light" ? "Sombre" : "Clair"}</small>
        </button>
      </nav>

      {/* PANIER */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <span>VOTRE SÉLECTION</span>
                <h2>Mon panier</h2>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Fermer le panier"
              >
                ×
              </button>
            </div>

            {validCart.length === 0 ? (
              <div className="cart-empty">
                <span>♧</span>
                <h3>Votre panier est vide</h3>
                <p>Ajoutez quelques spécialités italiennes.</p>

                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                >
                  Découvrir le menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {validCart.map((item) => (
                    <div className="cart-item" key={item.product.id}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div className="cart-item-info">
                        <h3>{item.product.name}</h3>

                        <strong>
                          {formatPrice(
                            item.product.price * item.quantity
                          )}
                        </strong>

                        <div className="quantity-controls">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="remove-cart-item"
                        onClick={() =>
                          removeFromCart(item.product.id)
                        }
                        aria-label={`Retirer ${item.product.name}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="cart-total">
                    <span>Total à payer</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>

                  <button
                    type="button"
                    className="checkout-button"
                    onClick={handleCheckout}
                  >
                    Valider ma commande
                    <span>→</span>
                  </button>

                  <button
                    type="button"
                    className="clear-cart-button"
                    onClick={clearCart}
                  >
                    Vider le panier
                  </button>

                  <p>
                    Le paiement et la validation définitive
                    seront activés lors de la prochaine étape.
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}