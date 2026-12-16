type AuthMode = "login" | "register" | "forgot";

interface AuthHeadingProps {
  mode: AuthMode;
}

export default function AuthHeading({ mode }: AuthHeadingProps) {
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