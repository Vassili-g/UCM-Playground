import { useEffect, useState } from "react";
// Bascule sert aux sections qui ont des props booléennes.
import { Bascule, Case, Section } from "./galerie";
import { Button } from "./components/Button/Button";
import type { ButtonColor, ButtonSize, ButtonVariant } from "./components/Button/Button";
import { Alert } from "./components/Alert/Alert";
import type { AlertType, AlertVariant } from "./components/Alert/Alert";
import { Icon } from "./components/Icon/Icon";
import { TileLink } from "./components/TileLink/TileLink";
import type { TileLinkVariant } from "./components/TileLink/TileLink";
import { StressTest } from "./components/StressTest/StressTest";
import type { StressTestCelluleSize, StressTestSelected, StressTestVariant } from "./components/StressTest/StressTest";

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

const BUTTON_COLORS: readonly ButtonColor[] = ["primary", "secondary", "info", "success", "warning", "danger"];
const BUTTON_VARIANTS: readonly ButtonVariant[] = ["contained", "outlined", "text"];
const BUTTON_SIZES: readonly ButtonSize[] = ["medium", "large", "small"];

function SectionButton() {
  const [size, setSize] = useState<ButtonSize>("medium");
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(true);
  const [iconLeft, setIconLeft] = useState(true);
  const [iconRight, setIconRight] = useState(true);

  return (
    <Section
      titre="Button"
      aide="Trois variantes × six couleurs. Les états hover, focus (touche Tab) et pressed se jouent au pointeur et au clavier ; disabled par la bascule."
      controles={
        <>
          <Menu libelle="Taille" valeur={size} options={BUTTON_SIZES} onChange={setSize} />
          <Bascule actif={disabled} libelle="disabled" onChange={setDisabled} />
          <Bascule actif={label} libelle="label" onChange={setLabel} />
          <Bascule actif={iconLeft} libelle="iconLeft" onChange={setIconLeft} />
          <Bascule actif={iconRight} libelle="iconRight" onChange={setIconRight} />
        </>
      }
    >
      {BUTTON_VARIANTS.flatMap((variant) =>
        BUTTON_COLORS.map((color) => (
          <Case key={`${variant}-${color}`} titre={`${variant} · ${color}`}>
            <Button
              color={color}
              variant={variant}
              size={size}
              disabled={disabled}
              label={label}
              iconLeft={iconLeft}
              iconRight={iconRight}
            />
          </Case>
        )),
      )}
    </Section>
  );
}

const ALERT_TYPES: readonly AlertType[] = ["info", "success", "warning", "danger"];
const ALERT_VARIANTS: readonly AlertVariant[] = ["filled", "outlined"];
const ALERT_SIZES = ["small", "medium", "large", "extra-large"] as const;

function SectionAlert() {
  const [size, setSize] = useState<(typeof ALERT_SIZES)[number]>("medium");
  const [title, setTitle] = useState(true);
  const [action, setAction] = useState(true);
  const [icon, setIcon] = useState(true);

  return (
    <Section
      titre="Alert"
      aide="Quatre types × deux variantes, soit les huit variants du contrat."
      controles={
        <>
          <Menu libelle="Taille de l'icône" valeur={size} options={ALERT_SIZES} onChange={setSize} />
          <Bascule actif={title} libelle="title" onChange={setTitle} />
          <Bascule actif={action} libelle="action" onChange={setAction} />
          <Bascule actif={icon} libelle="icon" onChange={setIcon} />
        </>
      }
    >
      {ALERT_TYPES.flatMap((type) =>
        ALERT_VARIANTS.map((variant) => (
          <Case key={`${type}-${variant}`} titre={`${type} · ${variant}`}>
            <Alert type={type} variant={variant} size={size} title={title} action={action} icon={icon} />
          </Case>
        )),
      )}
    </Section>
  );
}

const TILELINK_VARIANTS: readonly TileLinkVariant[] = ["info", "success"];
const TILELINK_SIZES = ["small", "medium", "large", "extra-large"] as const;

function SectionTileLink() {
  const [size, setSize] = useState<(typeof TILELINK_SIZES)[number]>("large");

  return (
    <Section
      titre="TileLink"
      aide="Deux variantes (info, success). L'état hover se joue en survolant la tuile."
      controles={<Menu libelle="Taille de l'icône" valeur={size} options={TILELINK_SIZES} onChange={setSize} />}
    >
      {TILELINK_VARIANTS.map((variant) => (
        <Case key={variant} titre={variant}>
          <TileLink variant={variant} size={size} href="#" />
        </Case>
      ))}
    </Section>
  );
}

const STRESSTEST_VARIANTS: readonly StressTestVariant[] = ["info", "success", "warning"];
const STRESSTEST_CELLULE_SIZES: readonly StressTestCelluleSize[] = ["small", "large"];
const STRESSTEST_SELECTED: readonly StressTestSelected[] = ["false", "true"];
const STRESSTEST_PASTILLE_SIZES = ["small", "medium", "large", "extra-large"] as const;

function SectionStressTest() {
  const [color, setColor] = useState<ButtonColor>("primary");
  const [buttonAExposerVariant, setButtonAExposerVariant] = useState<ButtonVariant>("contained");
  const [size, setSize] = useState<StressTestCelluleSize>("small");
  const [selected, setSelected] = useState<StressTestSelected>("true");
  const [avecPuce, setAvecPuce] = useState(false);
  const [cellule2Size, setCellule2Size] = useState<StressTestCelluleSize>("small");
  const [cellule2Selected, setCellule2Selected] = useState<StressTestSelected>("false");
  const [cellule2AvecPuce, setCellule2AvecPuce] = useState(true);
  const [pastilleSize, setPastilleSize] = useState<(typeof STRESSTEST_PASTILLE_SIZES)[number]>("small");

  return (
    <Section
      titre="StressTest"
      aide="Trois variants du contrat (info, success, warning). Le Button à exposer ne vaut que pour info ; les cellules, pour success ; la pastille, pour success et warning (survol pour son état hover). Large + true n'a aucune variante de .Cellule : la cellule ne se rend pas."
      controles={
        <>
          <Menu libelle="Button à exposer : color" valeur={color} options={BUTTON_COLORS} onChange={setColor} />
          <Menu libelle="Button à exposer : variant" valeur={buttonAExposerVariant} options={BUTTON_VARIANTS} onChange={setButtonAExposerVariant} />
          <Menu libelle="Cellule : size" valeur={size} options={STRESSTEST_CELLULE_SIZES} onChange={setSize} />
          <Menu libelle="Cellule : selected" valeur={selected} options={STRESSTEST_SELECTED} onChange={setSelected} />
          <Bascule actif={avecPuce} libelle="Cellule : avecPuce" onChange={setAvecPuce} />
          <Menu libelle="Cellule 2 : size" valeur={cellule2Size} options={STRESSTEST_CELLULE_SIZES} onChange={setCellule2Size} />
          <Menu libelle="Cellule 2 : selected" valeur={cellule2Selected} options={STRESSTEST_SELECTED} onChange={setCellule2Selected} />
          <Bascule actif={cellule2AvecPuce} libelle="Cellule 2 : avecPuce" onChange={setCellule2AvecPuce} />
          <Menu libelle="Pastille : taille de l'icône" valeur={pastilleSize} options={STRESSTEST_PASTILLE_SIZES} onChange={setPastilleSize} />
        </>
      }
    >
      {STRESSTEST_VARIANTS.map((variant) => (
        <Case key={variant} titre={variant}>
          <StressTest
            variant={variant}
            color={color}
            buttonAExposerVariant={buttonAExposerVariant}
            size={size}
            selected={selected}
            avecPuce={avecPuce}
            cellule2Size={cellule2Size}
            cellule2Selected={cellule2Selected}
            cellule2AvecPuce={cellule2AvecPuce}
            pastilleSize={pastilleSize}
          />
        </Case>
      ))}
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
      <SectionButton />
      <SectionAlert />
      <SectionTileLink />
      <SectionStressTest />
    </main>
  );
}
