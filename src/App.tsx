import { useEffect, useState } from "react";
// Bascule sert aux sections qui ont des props booléennes.
import { Case, Section } from "./galerie";
import { Icon } from "./components/Icon/Icon";

function Menu<T extends string>({
  libelle,
  valeur,
  options,
  onChange,
}: {
  libelle: string;
  valeur: T;
  options: readonly T[];
  onChange: (valeur: T) => void;
}) {
  return (
    <label>
      {libelle}{" "}
      <select value={valeur} onChange={(event) => onChange(event.currentTarget.value as T)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

const ICON_SIZES = ["small", "medium", "large", "extra-large"] as const;

function SectionIcon() {
  const [size, setSize] = useState<(typeof ICON_SIZES)[number]>("medium");

  return (
    <Section
      titre="Icon"
      aide="Quatre tailles. Le glyphe par défaut est square-dashed."
      controles={<Menu libelle="Taille" valeur={size} options={ICON_SIZES} onChange={setSize} />}
    >
      <Case titre={size}>
        <Icon size={size} />
      </Case>
    </Section>
  );
}

const MARQUES =["intencial", "marque-2"] as const;

export function App() {
  const [marque, setMarque] = useState<(typeof MARQUES)[number]>("intencial");
  // La marque est un mode de tokens : l'attribut posé sur <html> la donne à toute la page.
  useEffect(() => {
    document.documentElement.setAttribute("data-brand", marque);
  }, [marque]);

  return (
    <main>
      <header>
        <h1>Galerie des composants</h1>
        <p>
          Composants reconstruits à froid depuis leurs contrats UCM.
        </p>
        <Menu libelle="Marque" valeur={marque} options={MARQUES} onChange={setMarque} />
      </header>
      <SectionIcon />
    </main>
  );
}
