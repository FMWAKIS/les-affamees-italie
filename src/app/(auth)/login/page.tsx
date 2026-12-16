"use client";

import "./login.css";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import AuthForm, { type AuthMode } from "../../../components/auth/AuthForm";
import AuthHeading from "../../../components/auth/AuthHeading";
import ThemeButton from "../../../components/auth/ThemeButton";
import { createClient } from "../../../lib/supabase/client";

type Theme = "light" | "dark";

const FOOD_IMAGE =
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1800&q=90";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("login");
  const [theme, setTheme] = useState<Theme>("light");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    const supabase = createClient();

    setMessage("");
    setLoading(true);

    try {
      // CONNEXION
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setMessage(
            error.message === "Invalid login credentials"
              ? "Adresse e-mail ou mot de passe incorrect."
              : error.message
          );
          return;
        }

        router.replace("/dashboard");
        router.refresh();
        return;
      }

      // INSCRIPTION
      if (mode === "register") {
        const fullName = String(formData.get("fullName") || "").trim();
        const confirmPassword = String(
          formData.get("confirmPassword") || ""
        );

        if (!fullName) {
          setMessage("Veuillez saisir votre nom complet.");
          return;
        }

        if (password.length < 6) {
          setMessage("Le mot de passe doit contenir au moins 6 caractères.");
          return;
        }

        if (password !== confirmPassword) {
          setMessage("Les mots de passe ne correspondent pas.");
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        });

        if (error) {
          setMessage(error.message);
          return;
        }

        if (!data.session) {
          setMode("login");
          setMessage(
            "Votre compte a été créé. Consultez votre boîte e-mail pour confirmer votre inscription."
          );
          return;
        }

        router.replace("/dashboard");
        router.refresh();
        return;
      }

      // MOT DE PASSE OUBLIÉ
      if (mode === "forgot") {
        const { error } =
          await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/login`,
          });

        if (error) {
          setMessage(error.message);
          return;
        }

        setMessage(
          "Si cette adresse possède un compte, un e-mail de récupération lui sera envoyé."
        );
      }
    } catch (error) {
      console.error("Erreur Supabase :", error);
      setMessage("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={`app-shell theme-${theme}`}>
      {/* VERSION ORDINATEUR */}

      <section className="desktop-interface">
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

        <div className="desktop-auth">
          <ThemeButton theme={theme} onToggle={toggleTheme} />

          <div className="auth-content">
            <AuthHeading mode={mode} />

            <AuthForm
              mode={mode}
              message={loading ? "Veuillez patienter..." : message}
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

      {/* VERSION MOBILE */}

      <section className="mobile-interface">
        <header className="mobile-header">
          <div className="mobile-header-image">
            <img src={FOOD_IMAGE} alt="Cuisine italienne" />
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

        <div className="mobile-auth-content">
          <AuthHeading mode={mode} />

          <AuthForm
            mode={mode}
            message={loading ? "Veuillez patienter..." : message}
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