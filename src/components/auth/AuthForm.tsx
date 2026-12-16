import type { FormEvent } from "react";

export type AuthMode = "login" | "register" | "forgot";

interface AuthFormProps {
  mode: AuthMode;
  message: string;
  showPassword: boolean;
  onShowPassword: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChangeMode: (mode: AuthMode) => void;
}

export default function AuthForm({
  mode,
  message,
  showPassword,
  onShowPassword,
  onSubmit,
  onChangeMode,
}: AuthFormProps) {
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