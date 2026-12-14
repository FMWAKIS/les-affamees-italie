"use client";

import { useState } from "react";

type AuthMode = "login" | "register" | "forgot";

export default function Home() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    if (mode === "register") {
      const password = formData.get("password");
      const confirmPassword = formData.get("confirmPassword");

      if (password !== confirmPassword) {
        setMessage("Les deux mots de passe ne correspondent pas.");
        return;
      }

      setMessage("Inscription : la connexion à Supabase sera bientôt activée.");
      return;
    }

    if (mode === "login") {
      setMessage("Connexion : Supabase Auth sera bientôt activé.");
      return;
    }

    setMessage("La récupération du mot de passe sera bientôt activée.");
  };

  const changeMode = (newMode: AuthMode) => {
    setMessage("");
    setMode(newMode);
  };

  return (
    <main className="min-h-screen bg-[#f7f3ec] flex items-center justify-center p-3 sm:p-6">

      <div className="w-full max-w-[1180px] min-h-[720px] bg-white rounded-[28px] overflow-hidden shadow-[0_20px_80px_rgba(40,25,15,0.10)] grid lg:grid-cols-2">

        {/* =====================================
            PANNEAU GAUCHE - IDENTITÉ VISUELLE
        ===================================== */}

        <section className="relative hidden lg:flex flex-col justify-between p-12 text-white bg-[#241813] overflow-hidden">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1400&q=85')",
            }}
          />

          <div className="absolute inset-0 bg-[#1b100d]/55" />

          {/* LOGO OFFICIEL */}

          <div className="relative z-10">
            <img
              src="/logo-affamees-italie.webp"
              alt="Logo Les Affamées d’Italie"
              className="w-[280px] h-auto rounded-xl"
            />
          </div>

          {/* TEXTE PRINCIPAL */}

          <div className="relative z-10 max-w-md">

            <span className="text-xs uppercase tracking-[4px] text-[#f2c9a7]">
              Le goût italien, l'âme congolaise
            </span>

            <h2 className="text-5xl font-bold leading-[1.15] mt-6 font-serif">
              Le plaisir
              <br />
              commence
              <br />
              <span className="italic text-[#f0c6a3]">
                à table.
              </span>
            </h2>

            <p className="text-white/80 leading-7 mt-6 text-sm max-w-sm">
              Découvrez nos spécialités, commandez vos plats préférés
              et faites-vous livrer directement chez vous.
            </p>

            <div className="flex items-center gap-3 mt-9">
              <div className="w-10 h-[2px] bg-[#c94b3e]" />

              <span className="text-xs tracking-[2px] uppercase text-white/80">
                Une expérience savoureuse
              </span>
            </div>

          </div>

          {/* PIED DE PAGE */}

          <div className="relative z-10 flex justify-between text-xs text-white/60">
            <span>© 2026 Les Affamées d’Italie</span>
            <span>Fait avec passion.</span>
          </div>

        </section>


        {/* =====================================
            PANNEAU DROIT - AUTHENTIFICATION
        ===================================== */}

        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">

          <div className="max-w-[410px] w-full mx-auto">

            {/* LOGO MOBILE */}

            <div className="lg:hidden flex justify-center mb-10">
              <img
                src="/logo-affamees-italie.webp"
                alt="Logo Les Affamées d’Italie"
                className="w-[240px] h-auto"
              />
            </div>


            {/* TITRE */}

            <div className="mb-9">

              <p className="text-[#a52d24] text-xs font-bold uppercase tracking-[3px] mb-4">
                Bienvenue chez vous
              </p>

              <h1 className="text-3xl sm:text-[38px] font-bold text-[#241813] font-serif leading-tight">

                {mode === "login"
                  ? "Heureux de vous revoir."
                  : mode === "register"
                  ? "Rejoignez-nous."
                  : "Mot de passe oublié ?"}

              </h1>

              <p className="text-sm text-gray-500 mt-3 leading-6">

                {mode === "login"
                  ? "Connectez-vous pour retrouver vos plats préférés et suivre vos commandes."
                  : mode === "register"
                  ? "Créez votre compte et profitez pleinement de notre expérience culinaire."
                  : "Indiquez votre adresse e-mail pour recevoir les instructions de récupération."}

              </p>

            </div>


            {/* FORMULAIRE */}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NOM COMPLET */}

              {mode === "register" && (
                <div>

                  <label className="block text-sm font-semibold text-[#30251f] mb-2">
                    Nom complet
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Ex. Jean Dupont"
                    className="w-full px-4 py-3.5 rounded-xl border border-[#e9e4df] bg-[#fcfbf9] outline-none focus:border-[#a52d24] transition"
                  />

                </div>
              )}


              {/* EMAIL */}

              <div>

                <label className="block text-sm font-semibold text-[#30251f] mb-2">
                  Adresse e-mail
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="vous@exemple.com"
                  className="w-full px-4 py-3.5 rounded-xl border border-[#e9e4df] bg-[#fcfbf9] outline-none focus:border-[#a52d24] transition"
                />

              </div>


              {/* MOT DE PASSE */}

              {mode !== "forgot" && (
                <div>

                  <div className="flex justify-between items-center mb-2">

                    <label className="text-sm font-semibold text-[#30251f]">
                      Mot de passe
                    </label>

                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => changeMode("forgot")}
                        className="text-xs font-semibold text-[#a52d24] hover:underline"
                      >
                        Mot de passe oublié ?
                      </button>
                    )}

                  </div>

                  <div className="relative">

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      minLength={6}
                      placeholder="Minimum 6 caractères"
                      className="w-full px-4 py-3.5 pr-20 rounded-xl border border-[#e9e4df] bg-[#fcfbf9] outline-none focus:border-[#a52d24] transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500"
                    >
                      {showPassword ? "Masquer" : "Afficher"}
                    </button>

                  </div>

                </div>
              )}


              {/* CONFIRMATION MOT DE PASSE */}

              {mode === "register" && (
                <div>

                  <label className="block text-sm font-semibold text-[#30251f] mb-2">
                    Confirmer le mot de passe
                  </label>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    required
                    minLength={6}
                    placeholder="Répétez votre mot de passe"
                    className="w-full px-4 py-3.5 rounded-xl border border-[#e9e4df] bg-[#fcfbf9] outline-none focus:border-[#a52d24] transition"
                  />

                </div>
              )}


              {/* RESTER CONNECTÉ */}

              {mode === "login" && (
                <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">

                  <input
                    type="checkbox"
                    name="remember"
                    className="accent-[#a52d24] w-4 h-4"
                  />

                  Rester connecté

                </label>
              )}


              {/* BOUTON PRINCIPAL */}

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#a52d24] text-white font-bold text-sm tracking-wide hover:bg-[#85231c] transition shadow-lg shadow-red-900/10"
              >

                {mode === "login"
                  ? "SE CONNECTER"
                  : mode === "register"
                  ? "CRÉER MON COMPTE"
                  : "RÉINITIALISER MON MOT DE PASSE"}

              </button>


              {/* MESSAGE */}

              {message && (
                <div className="p-3 rounded-xl bg-[#f9eee9] text-[#873026] text-sm text-center">
                  {message}
                </div>
              )}

            </form>


            {/* SÉPARATEUR */}

            <div className="relative flex items-center gap-4 my-8">

              <div className="h-px bg-[#eee9e4] flex-1" />

              <span className="text-xs text-gray-400">
                OU
              </span>

              <div className="h-px bg-[#eee9e4] flex-1" />

            </div>


            {/* NAVIGATION CONNEXION / INSCRIPTION */}

            <p className="text-center text-sm text-gray-500">

              {mode === "login" ? (
                <>
                  Vous n'avez pas encore de compte ?{" "}

                  <button
                    type="button"
                    onClick={() => changeMode("register")}
                    className="font-bold text-[#a52d24] hover:underline"
                  >
                    S'inscrire
                  </button>
                </>
              ) : (
                <>
                  {mode === "forgot"
                    ? "Vous vous souvenez de votre mot de passe ?"
                    : "Vous avez déjà un compte ?"}{" "}

                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="font-bold text-[#a52d24] hover:underline"
                  >
                    Se connecter
                  </button>
                </>
              )}

            </p>


            {/* CONDITIONS */}

            <div className="mt-12 text-center">

              <p className="text-xs text-gray-400 leading-6">
                En continuant, vous acceptez nos conditions d'utilisation
                et notre politique de confidentialité.
              </p>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}