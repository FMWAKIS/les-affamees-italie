"use client";

import { useEffect, useState, type FormEvent } from "react";
import "./globals.css";

type AuthMode = "login" | "register" | "forgot";
type Theme = "light" | "dark";

const FOOD_IMAGE =
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1800&q=90";

export default function Home() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [theme, setTheme] = useState<Theme>("light");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("affamees-theme");

    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    }
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";

    setTheme(next);
    localStorage.setItem("affamees-theme", next);
  }

  function changeMode(next: AuthMode) {
    setMode(next);
    setMessage("");
    setShowPassword(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    if (mode === "register") {
      if (data.get("password") !== data.get("confirmPassword")) {
        setMessage("Les mots de passe ne correspondent pas.");
        return;
      }

      setMessage("L'inscription sera bientôt connectée à Supabase.");
      return;
    }

    if (mode === "forgot") {
      setMessage("La récupération du mot de passe sera bientôt activée.");
      return;
    }

    setMessage("La connexion sera bientôt connectée à Supabase.");
  }

  return (
    <main className={`app-shell theme-${theme}`}>

      {/* =========================================
          VERSION ORDINATEUR
      ========================================= */}

      <section className="desktop-interface">

        {/* PANNEAU GAUCHE */}

        <div className="desktop-visual">

          <img
            src={FOOD_IMAGE}
            alt="Cuisine italienne"
            className="desktop-background"
          />

          <div className="desktop-overlay" />

          <div className="desktop-brand">
            <img
              src="/logo-affamees-italie.webp"
              alt="Les Affamées d'Italie"
              className="desktop-logo"
            />
          </div>

          <div className="desktop-presentation">

            <span className="eyebrow">
              LE GOÛT ITALIEN, L'ÂME CONGOLAISE
            </span>

            <h1>
              Le plaisir
              <br />
              commence
              <br />
              <span>à table.</span>
            </h1>

            <p>
              Une cuisine généreuse, des saveurs authentiques
              et le plaisir de retrouver vos plats préférés.
              Découvrez une expérience culinaire qui vous ressemble.
            </p>

            <div className="presentation-line">
              <span />
              UNE EXPÉRIENCE SAVOUREUSE
            </div>

          </div>

          <div className="desktop-footer">
            <span>© 2026 LES AFFAMÉES D'ITALIE</span>
            <span>FAIT AVEC PASSION.</span>
          </div>

        </div>

        {/* PANNEAU DROIT */}

        <div className="desktop-auth">

          <ThemeButton theme={theme} onToggle={toggleTheme} />

          <div className="auth-content">

            <AuthHeading mode={mode} theme={theme} />

            <AuthForm
              mode={mode}
              theme={theme}
              message={message}
              showPassword={showPassword}
              onShowPassword={() => setShowPassword(!showPassword)}
              onSubmit={handleSubmit}
              onChangeMode={changeMode}
            />

          </div>

          <div className="desktop-legal">
            En continuant, vous acceptez nos conditions d'utilisation
            et notre politique de confidentialité.
          </div>

        </div>

      </section>


      {/* =========================================
          VERSION MOBILE
      ========================================= */}

      <section className="mobile-interface">

        {/* EN-TÊTE MOBILE */}

        <header className="mobile-header">

          <div className="mobile-header-image">
            <img
              src={FOOD_IMAGE}
              alt="Cuisine italienne"
            />

            <div className="mobile-image-overlay" />
          </div>

          <div className="mobile-brand-area">

            <img
              src="/logo-affamees-italie.webp"
              alt="Les Affamées d'Italie"
              className="mobile-logo"
            />

            <p>LE GOÛT ITALIEN, L'ÂME CONGOLAISE</p>

          </div>

          <ThemeButton theme={theme} onToggle={toggleTheme} />

        </header>

        {/* FORMULAIRE MOBILE */}

        <div className="mobile-auth-content">

          <AuthHeading mode={mode} theme={theme} />

          <AuthForm
            mode={mode}
            theme={theme}
            message={message}
            showPassword={showPassword}
            onShowPassword={() => setShowPassword(!showPassword)}
            onSubmit={handleSubmit}
            onChangeMode={changeMode}
          />

          <div className="mobile-legal">
            En continuant, vous acceptez nos conditions d'utilisation
            et notre politique de confidentialité.
          </div>

        </div>

        <footer className="mobile-footer">
          © 2026 LES AFFAMÉES D'ITALIE
        </footer>

      </section>

    </main>
  );
}


/* =========================================
   BOUTON THÈME
========================================= */

function ThemeButton({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="theme-button"
      onClick={onToggle}
      aria-label="Changer de thème"
    >
      <span>{theme === "light" ? "☾" : "☀"}</span>
      {theme === "light" ? "Mode sombre" : "Mode clair"}
    </button>
  );
}


/* =========================================
   TITRE AUTHENTIFICATION
========================================= */

function AuthHeading({
  mode,
  theme,
}: {
  mode: AuthMode;
  theme: Theme;
}) {
  return (
    <div className="auth-heading">

      <span className="auth-eyebrow">
        BIENVENUE CHEZ VOUS
      </span>

      <h2>
        {mode === "login"
          ? "Heureux de vous revoir."
          : mode === "register"
          ? "Rejoignez-nous."
          : "Mot de passe oublié ?"}
      </h2>

      <p>
        {mode === "login"
          ? "Connectez-vous pour retrouver vos plats préférés et suivre vos commandes."
          : mode === "register"
          ? "Créez votre compte et découvrez notre expérience culinaire."
          : "Entrez votre adresse e-mail pour récupérer votre accès."}
      </p>

    </div>
  );
}


/* =========================================
   FORMULAIRE AUTHENTIFICATION
========================================= */

function AuthForm({
  mode,
  theme,
  message,
  showPassword,
  onShowPassword,
  onSubmit,
  onChangeMode,
}: {
  mode: AuthMode;
  theme: Theme;
  message: string;
  showPassword: boolean;
  onShowPassword: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChangeMode: (mode: AuthMode) => void;
}) {
  return (
    <div className="auth-form-wrapper">

      <form onSubmit={onSubmit} className="auth-form">

        {mode === "register" && (
          <div className="form-group">
            <label>Nom complet</label>

            <input
              type="text"
              name="fullName"
              placeholder="Votre nom complet"
              autoComplete="name"
              required
            />
          </div>
        )}

        <div className="form-group">

          <label>Adresse e-mail</label>

          <input
            type="email"
            name="email"
            placeholder="vous@exemple.com"
            autoComplete="email"
            required
          />

        </div>

        {mode !== "forgot" && (
          <div className="form-group">

            <div className="label-row">

              <label>Mot de passe</label>

              {mode === "login" && (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => onChangeMode("forgot")}
                >
                  Mot de passe oublié ?
                </button>
              )}

            </div>

            <div className="password-field">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Votre mot de passe"
                autoComplete={
                  mode === "login"
                    ? "current-password"
                    : "new-password"
                }
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={onShowPassword}
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>

            </div>

          </div>
        )}

        {mode === "register" && (
          <div className="form-group">

            <label>Confirmer le mot de passe</label>

            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Répétez votre mot de passe"
              autoComplete="new-password"
              minLength={6}
              required
            />

          </div>
        )}

        {mode === "login" && (
          <label className="remember-option">

            <input type="checkbox" name="remember" />

            <span>Rester connecté</span>

          </label>
        )}

        <button type="submit" className="submit-button">

          {mode === "login"
            ? "SE CONNECTER"
            : mode === "register"
            ? "CRÉER MON COMPTE"
            : "RÉINITIALISER MON MOT DE PASSE"}

        </button>

        {message && (
          <div className="form-message">
            {message}
          </div>
        )}

      </form>

      <div className="auth-divider">
        <span />
        OU
        <span />
      </div>

      <div className="auth-switch">

        {mode === "login" ? (
          <>
            Vous n'avez pas encore de compte ?

            <button
              type="button"
              onClick={() => onChangeMode("register")}
            >
              S'inscrire
            </button>
          </>
        ) : (
          <>
            Vous avez déjà un compte ?

            <button
              type="button"
              onClick={() => onChangeMode("login")}
            >
              Se connecter
            </button>
          </>
        )}

      </div>

    </div>
  );
}