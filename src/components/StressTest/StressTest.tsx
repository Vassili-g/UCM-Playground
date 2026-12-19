import type { ComponentType, CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Alert } from "../Alert/Alert";
import type { AlertType, AlertVariant } from "../Alert/Alert";
import { Button } from "../Button/Button";
import type { ButtonColor, ButtonVariant } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import type { IconProps, IconSize } from "../Icon/Icon";
import { TileLink } from "../TileLink/TileLink";
import type { TileLinkVariant } from "../TileLink/TileLink";
import "./StressTest.css";

/*
 * Transcription statique de StressTest.contract.json (contrat 15.1).
 *
 * Couverture portable : partielle. Les diagnostics d'export sont rapportés à
 * l'endroit du manque, par un commentaire « Diagnostic ».
 */

export type StressTestVariant = "success" | "warning" | "info";
export type StressTestSelected = "false" | "true";
export type StressTestCelluleSize = "small" | "large";

export interface StressTestProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "color" | "children"> {
  /** Axe `variant` du contrat. Aucun défaut publié : « info » est la variation par défaut selon `descriptions`. */
  variant?: StressTestVariant;
  /**
   * Composant posé à l'emplacement « Badge » (instance-swap `badge`, défaut « Icon »).
   * Diagnostic : la valeur préférée « .Pastille » est un composant interne dont le
   * contrat ne dit pas le rendu ; elle n'est pas offerte.
   */
  badge?: ComponentType<IconProps>;
  /** Source : Button-a-exposer.color. Défaut de l'échantillon : primary. */
  color?: ButtonColor;
  /** Source : Button-a-exposer.variant. Défaut de l'échantillon : contained. */
  buttonAExposerVariant?: ButtonVariant;
  /** Source : .Cellule.size (première cellule). */
  size?: StressTestCelluleSize;
  /** Source : .Cellule.selected (première cellule). */
  selected?: StressTestSelected;
  /** Source : .Cellule.avecPuce (première cellule). */
  avecPuce?: boolean;
  /** Source : .Cellule.contenu (première cellule). Le contrat ne publie aucun contenu par défaut. */
  contenu?: ReactNode;
  /** Source : .Cellule.size (seconde cellule). */
  cellule2Size?: StressTestCelluleSize;
  /** Source : .Cellule.selected (seconde cellule). */
  cellule2Selected?: StressTestSelected;
  /** Source : .Cellule.avecPuce (seconde cellule). */
  cellule2AvecPuce?: boolean;
  /** Source : .Cellule.contenu (seconde cellule). */
  cellule2Contenu?: ReactNode;
  /** Source : .Pastille.size, c'est-à-dire la taille de son icône. */
  pastilleSize?: IconSize;
  /** Source : .Pastille.glyph. Sans réglage, le glyphe posé par le variant. */
  glyph?: string;
}

interface Contour {
  color: string;
  width: string;
}

/** Contour `inLayout: true` : il compte dans la mise en page. */
function contourDansLaMiseEnPage({ color, width }: Contour): CSSProperties {
  return {
    boxSizing: "border-box",
    borderStyle: "solid",
    borderWidth: width,
    borderColor: color,
  };
}

/* ----------------------------------------------------------------------------
 * Styles de texte
 * ------------------------------------------------------------------------- */

const TEXTE = {
  "title.medium": {
    fontFamily: "var(--primitives-fontfamily-base)",
    fontSize: "var(--typography-title-medium-font-size)",
    fontWeight: "var(--typography-title-medium-font-weight)",
    lineHeight: "var(--typography-title-medium-line-height)",
    letterSpacing: "var(--typography-title-medium-letter-spacing)",
  },
  "body.medium": {
    fontFamily: "var(--primitives-fontfamily-base)",
    fontSize: "var(--typography-body-medium-font-size)",
    fontWeight: "var(--typography-body-medium-font-weight)",
    lineHeight: "var(--typography-body-medium-line-height)",
    letterSpacing: "var(--typography-body-medium-letter-spacing)",
  },
  "label.medium": {
    fontFamily: "var(--primitives-fontfamily-base)",
    fontSize: "var(--typography-label-medium-font-size)",
    fontWeight: "var(--typography-label-medium-font-weight)",
    lineHeight: "var(--typography-label-medium-line-height)",
    letterSpacing: "var(--typography-label-medium-letter-spacing)",
    textTransform: "uppercase",
  },
  "body.large": {
    fontFamily: "var(--primitives-fontfamily-base)",
    fontSize: "var(--typography-body-large-font-size)",
    fontWeight: "var(--typography-body-large-font-weight)",
    lineHeight: "var(--typography-body-large-line-height)",
    letterSpacing: "var(--typography-body-large-letter-spacing)",
  },
  "body.small": {
    fontFamily: "var(--primitives-fontfamily-base)",
    fontSize: "var(--typography-body-small-font-size)",
    fontWeight: "var(--typography-body-small-font-weight)",
    lineHeight: "var(--typography-body-small-line-height)",
    letterSpacing: "var(--typography-body-small-letter-spacing)",
  },
} as const satisfies Record<string, CSSProperties>;

/* ----------------------------------------------------------------------------
 * Table des variants (axe `variant`, dans l'ordre de structure.variantAxes)
 * ------------------------------------------------------------------------- */

interface Tuile {
  colonne: number;
  ligne: number;
  largeur?: number;
  hauteurDeLignes?: number;
  hauteur?: string;
}

interface Colonne {
  titre: string;
  description: string;
  styleDescription: "body.small" | "body.medium";
  lien?: string;
}

const INFO = {
  fond: "var(--components-stresstest-info-base-color-background)",
  texte: "var(--components-stresstest-info-head-color-text)",
  tuile: "var(--components-stresstest-info-tilesgrid-color-tile)",
  contourBase: {
    color: "var(--components-stresstest-info-base-color-border)",
    width: "var(--components-stresstest-info-base-size-border-width)",
  },
  saisieFond: "var(--components-stresstest-info-userinput-color-background)",
  saisieContour: {
    color: "var(--components-stresstest-info-userinput-color-border)",
    width: "var(--components-stresstest-info-userinput-size-border-width)",
  },
  etiquetteFond: "var(--components-stresstest-info-userinput-color-background-tag)",
  etiquetteTexte: "var(--components-stresstest-info-userinput-color-text-tag)",
  titre: "var(--components-stresstest-info-textcolumns-color-title)",
  description: "var(--components-stresstest-info-textcolumns-color-description)",
  lien: "var(--components-stresstest-info-textcolumns-color-link)",
  separateur: "var(--components-stresstest-info-divider-color-background)",
  echelle: [
    "var(--components-stresstest-info-scalewrap-color-scale-1)",
    "var(--components-stresstest-info-scalewrap-color-scale-2)",
    "var(--components-stresstest-info-scalewrap-color-scale-3)",
    "var(--components-stresstest-info-scalewrap-color-scale-4)",
    "var(--components-stresstest-info-scalewrap-color-scale-5)",
    "var(--components-stresstest-info-scalewrap-color-scale-6)",
  ],
  entete:
    "Première variante du composant StressTest qui test l’imbrication de composants, les GRID, le wrap auto, le flew between, les paddings à différentes dimensions, les border radius à différentes dimensions.",
  alerte: {
    type: "info" as AlertType,
    variant: "filled" as AlertVariant,
    titre: "Vous devez choisir",
    description: "Choisissez entre les deux options disponibles",
    glyph: "circle-info",
  },
  lignes: ["15px", "fit-content(100%)", "fit-content(100%)", "fit-content(100%)", "fit-content(100%)"],
  tuiles: [
    { colonne: 1, ligne: 1 },
    { colonne: 2, ligne: 1 },
    { colonne: 3, ligne: 1 },
    { colonne: 4, ligne: 1 },
    { colonne: 1, ligne: 2, hauteur: "15px" },
    { colonne: 2, ligne: 2, largeur: 2, hauteur: "15px" },
    { colonne: 4, ligne: 2, hauteur: "15px" },
    { colonne: 1, ligne: 3, largeur: 4, hauteurDeLignes: 2, hauteur: "40px" },
    { colonne: 1, ligne: 5, hauteur: "15px" },
    { colonne: 2, ligne: 5, hauteur: "15px" },
    { colonne: 3, ligne: 5, hauteur: "15px" },
    { colonne: 4, ligne: 5, hauteur: "15px" },
  ] satisfies Tuile[],
  colonnes: [
    {
      titre: "Point 1",
      description: "Ce qui est important de faire pour le point 1 c’est de suivre impérativement les règles du point 1",
      styleDescription: "body.small",
      lien: "Lien vers ressource 1",
    },
    {
      titre: "Point 2",
      description: "Ce qui est important de faire pour le point 2 c’est de suivre impérativement les règles du point 2",
      styleDescription: "body.small",
      lien: "Lien vers ressource 2",
    },
    {
      titre: "Point 3",
      description: "Ce qui est important de faire pour le point 3 c’est de suivre impérativement les règles du point 3",
      styleDescription: "body.small",
      lien: "Lien vers ressource 3",
    },
  ] satisfies Colonne[],
  boutons: [
    { color: "success", variant: "contained" },
    { color: "danger", variant: "contained" },
    null,
  ] as ReadonlyArray<{ color: ButtonColor; variant: ButtonVariant } | null>,
  tuilesLiens: [
    { variant: "info", glyph: "square-down-left" },
    { variant: "info", glyph: "square-dashed" },
    { variant: "info", glyph: "user-nurse" },
    { variant: "info", glyph: "snake" },
    { variant: "info", glyph: "regular-link-circle-plus" },
    { variant: "info", glyph: "objects-align-left" },
    { variant: "info", glyph: "square-root" },
  ] as ReadonlyArray<{ variant: TileLinkVariant; glyph: string }>,
};

const SUCCESS = {
  fond: "var(--components-stresstest-info-base-color-background)",
  texte: "var(--components-stresstest-info-head-color-text)",
  tuile: "var(--components-stresstest-success-tilesgrid-color-tile)",
  contourBase: {
    color: "var(--components-stresstest-info-base-color-border)",
    width: "var(--components-stresstest-info-base-size-border-width)",
  },
  titre: "var(--components-stresstest-info-textcolumns-color-title)",
  description: "var(--components-stresstest-info-textcolumns-color-description)",
  lien: "var(--components-stresstest-info-textcolumns-color-link)",
  separateur: "var(--components-stresstest-info-divider-color-background)",
  echelle: [
    "var(--components-stresstest-success-scalewrap-color-scale-1)",
    "var(--components-stresstest-success-scalewrap-color-scale-2)",
    "var(--components-stresstest-success-scalewrap-color-scale-3)",
    "var(--components-stresstest-success-scalewrap-color-scale-4)",
    "var(--components-stresstest-success-scalewrap-color-scale-5)",
    "var(--components-stresstest-success-scalewrap-color-scale-6)",
  ],
  entete:
    "Seconde variante du composant StressTest qui test des variations d’affichage basées sur la 1ère variante et la configuration de composants enfants.",
  alerte: {
    type: "success" as AlertType,
    variant: "outlined" as AlertVariant,
    titre: "Le projet est validé",
    description: "Vous n’avez plus rien à faire",
    glyph: "circle-check",
  },
  lignes: ["15px", "15px", "15px", "fit-content(100%)", "fit-content(100%)"],
  tuiles: [
    { colonne: 1, ligne: 1, hauteurDeLignes: 2 },
    { colonne: 2, ligne: 1 },
    { colonne: 3, ligne: 1 },
    { colonne: 4, ligne: 1 },
    { colonne: 2, ligne: 2 },
    { colonne: 3, ligne: 2 },
    { colonne: 4, ligne: 2, hauteurDeLignes: 2 },
    { colonne: 1, ligne: 3 },
    { colonne: 2, ligne: 3 },
    { colonne: 3, ligne: 3 },
    { colonne: 1, ligne: 4, hauteur: "15px" },
    { colonne: 2, ligne: 4, hauteur: "15px" },
    { colonne: 3, ligne: 4, largeur: 2, hauteur: "15px" },
    { colonne: 1, ligne: 5, hauteur: "15px" },
    { colonne: 2, ligne: 5, hauteur: "15px" },
    { colonne: 3, ligne: 5, hauteur: "15px" },
    { colonne: 4, ligne: 5, hauteur: "15px" },
  ] satisfies Tuile[],
  colonnes: [
    {
      titre: "Point 1",
      description: "Ce qui est important de faire pour le point 1 c’est de suivre impérativement les règles du point 1",
      styleDescription: "body.medium",
    },
    {
      titre: "Point 2",
      description: "Ce qui est important de faire pour le point 2 c’est de suivre impérativement les règles du point 2",
      styleDescription: "body.small",
      lien: "Lien vers ressource 2",
    },
  ] satisfies Colonne[],
  boutons: [
    { color: "secondary", variant: "text" },
    { color: "success", variant: "text" },
    { color: "info", variant: "outlined" },
  ] as ReadonlyArray<{ color: ButtonColor; variant: ButtonVariant } | null>,
  tuilesLiens: [
    { variant: "success", glyph: "square-ellipsis-vertical" },
    { variant: "info", glyph: "type-cto" },
    { variant: "info", glyph: "restroom" },
    { variant: "info", glyph: "signature-lock" },
    { variant: "info", glyph: "meter-fire" },
    { variant: "info", glyph: "tire-rugged" },
    { variant: "success", glyph: "square-phone" },
  ] as ReadonlyArray<{ variant: TileLinkVariant; glyph: string }>,
};

const WARNING = {
  fond: "var(--components-stresstest-info-base-color-background)",
  texte: "var(--components-stresstest-info-head-color-text)",
  tuile: "var(--components-stresstest-warning-tilesgrid-color-tile)",
  contourBase: {
    color: "var(--components-stresstest-info-base-color-border)",
    width: "var(--components-stresstest-info-base-size-border-width)",
  },
  separateur: "var(--components-stresstest-info-divider-color-background)",
  pastilleFond: "var(--components-stresstest-warning-badge-color-background)",
  pastillePremierPlan: "var(--components-stresstest-warning-badge-color-foreground)",
  pastilleContour: {
    color: "var(--components-stresstest-warning-badge-color-foreground)",
    width: "var(--components-stresstest-warning-badge-size-border)",
  },
  entete:
    "Troisième variante du composant StressTest qui test les éléments en position absolute, les rotations et la configuration de composants enfants.",
  alerte: {
    type: "warning" as AlertType,
    variant: "filled" as AlertVariant,
    titre: "Attention",
    description: "Ceci est un avertissement",
    glyph: "triangle-exclamation",
  },
  lignes: ["15px", "fit-content(100%)", "fit-content(100%)", "fit-content(100%)", "fit-content(100%)"],
  tuiles: [
    { colonne: 1, ligne: 1 },
    { colonne: 2, ligne: 1 },
    { colonne: 3, ligne: 1 },
    { colonne: 4, ligne: 1 },
    { colonne: 1, ligne: 2, hauteur: "15px" },
    { colonne: 2, ligne: 2, largeur: 2, hauteur: "15px" },
    { colonne: 4, ligne: 2, hauteur: "15px" },
    { colonne: 1, ligne: 3, largeur: 4, hauteurDeLignes: 2, hauteur: "40px" },
    { colonne: 1, ligne: 5, hauteur: "15px" },
    { colonne: 2, ligne: 5, hauteur: "15px" },
    { colonne: 3, ligne: 5, hauteur: "15px" },
    { colonne: 4, ligne: 5, hauteur: "15px" },
  ] satisfies Tuile[],
  tuilesLiens: [
    { variant: "info", glyph: "circle-u" },
    { variant: "success", glyph: "square-g" },
    { variant: "success", glyph: "stopwatch" },
    { variant: "info", glyph: "yen-sign" },
    { variant: "info", glyph: "moon-over-sun" },
    { variant: "info", glyph: "gifts" },
    { variant: "info", glyph: "ruler-combined" },
  ] as ReadonlyArray<{ variant: TileLinkVariant; glyph: string }>,
};

/** Glyphe que le renvoi de « .Pastille » pose dans chaque variant qui la contient. */
const GLYPHE_DE_LA_PASTILLE = {
  success: "starfighter",
  warning: "starship-freighter",
} as const;

/* ----------------------------------------------------------------------------
 * Fragments partagés
 * ------------------------------------------------------------------------- */

const RACINE: CSSProperties = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "fit-content",
  height: "fit-content",
  maxWidth: "var(--components-stresstest-info-base-size-max-width)",
  gap: "var(--components-stresstest-info-base-size-gap)",
  paddingInline: "var(--components-stresstest-info-base-size-padding)",
  paddingBlock: "var(--components-stresstest-info-base-size-padding)",
  borderRadius: "var(--components-stresstest-info-base-size-radius)",
};

function Entete({ texte, description }: { texte: string; description: string }) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: "var(--components-stresstest-info-head-size-gap)",
      }}
    >
      <div style={{ ...TEXTE["title.medium"], color: texte, fill: texte }}>Titre</div>
      <div style={{ ...TEXTE["body.medium"], alignSelf: "stretch", color: texte, fill: texte }}>{description}</div>
    </div>
  );
}

function GrilleDeTuiles({ lignes, tuiles, couleur }: { lignes: string[]; tuiles: Tuile[]; couleur: string }) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gridTemplateRows: lignes.join(" "),
        columnGap: "var(--components-stresstest-info-tilesgrid-size-gap-col)",
        rowGap: "var(--components-stresstest-info-tilesgrid-size-gap-rows)",
      }}
    >
      {tuiles.map((tuile, rang) => (
        <div
          key={rang}
          style={{
            gridColumn: tuile.largeur ? `${tuile.colonne} / span ${tuile.largeur}` : String(tuile.colonne),
            gridRow: tuile.hauteurDeLignes ? `${tuile.ligne} / span ${tuile.hauteurDeLignes}` : String(tuile.ligne),
            height: tuile.hauteur,
            borderRadius: "var(--components-stresstest-info-tilesgrid-size-radius)",
            backgroundColor: couleur,
          }}
        />
      ))}
    </div>
  );
}

function Colonnes({
  colonnes,
  titre,
  description,
  lien,
}: {
  colonnes: Colonne[];
  titre: string;
  description: string;
  lien: string;
}) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: "var(--components-stresstest-info-textcolumns-size-gap)",
      }}
    >
      {colonnes.map((colonne) => (
        <div
          key={colonne.titre}
          style={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "var(--components-stresstest-info-textcolumns-size-gap-col)",
          }}
        >
          <div style={{ ...TEXTE["body.large"], alignSelf: "stretch", color: titre, fill: titre }}>{colonne.titre}</div>
          <div
            style={{
              ...TEXTE[colonne.styleDescription],
              alignSelf: "stretch",
              color: description,
              fill: description,
            }}
          >
            {colonne.description}
          </div>
          {colonne.lien ? (
            <div style={{ ...TEXTE["label.medium"], alignSelf: "stretch", color: lien, fill: lien }}>{colonne.lien}</div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Separateur({ couleur }: { couleur: string }) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        width: "100%",
        maxWidth: "var(--components-stresstest-info-divider-size-max-width)",
        marginInline: "auto",
        height: "var(--components-stresstest-info-divider-size-height)",
        backgroundColor: couleur,
      }}
    />
  );
}

function RangeeDeLiens({ liens }: { liens: ReactNode[] }) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        alignItems: "center",
        columnGap: "var(--components-stresstest-info-tilelinkswrap-size-gap-x)",
        rowGap: "var(--components-stresstest-info-tilelinkswrap-size-gap-y)",
      }}
    >
      {liens}
    </div>
  );
}

function Echelle({
  couleurs,
  hauteur,
  rayonGauche,
  rayonDroit,
}: {
  couleurs: string[];
  hauteur: string;
  rayonGauche: CSSProperties;
  rayonDroit: CSSProperties;
}) {
  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        alignItems: "center",
        height: hauteur,
      }}
    >
      {couleurs.map((couleur, rang) => (
        <div
          key={rang}
          style={{
            alignSelf: "stretch",
            flexGrow: 1,
            backgroundColor: couleur,
            ...(rang === 0 ? rayonGauche : null),
            ...(rang === couleurs.length - 1 ? rayonDroit : null),
          }}
        />
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Pièce « .Puce »  (vue v5, une seule variante)
 * ------------------------------------------------------------------------- */

function Puce() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        // Slot « puce » de .Cellule : size {width: puce.size.height, height: puce.size.width}, tel que publié.
        width: "var(--components-stresstest-info-puce-size-height)",
        height: "var(--components-stresstest-info-puce-size-width)",
        borderRadius: "var(--components-stresstest-info-puce-size-radius)",
        backgroundColor: "var(--components-stresstest-info-puce-color-background)",
      }}
    >
      {/* Valeurs posées par le renvoi : avecIcone true, glyph star. */}
      <span
        style={{
          display: "contents",
          color: "var(--components-stresstest-info-puce-color-icon)",
          fill: "var(--components-stresstest-info-puce-color-icon)",
        }}
      >
        <Icon glyph="star" size="small" />
      </span>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Pièce « .Cellule »  (axes size × selected)
 * ------------------------------------------------------------------------- */

const CELLULES = {
  "small/false": {
    fond: "var(--components-stresstest-info-cellule-color-unselected-background)",
    avecPuce: true,
    ecart: "var(--components-stresstest-info-cellule-size-gap-1)",
    ecartDuTitre: "var(--components-stresstest-info-cellule-size-gap-2)",
  },
  "small/true": {
    fond: "var(--components-stresstest-info-cellule-color-selected-background)",
    avecPuce: true,
    ecart: "var(--components-stresstest-info-cellule-size-gap-1)",
    ecartDuTitre: "var(--components-stresstest-info-cellule-size-gap-2)",
  },
  "large/false": {
    fond: "var(--components-stresstest-info-cellule-color-unselected-background)",
    avecPuce: false,
    ecart: "var(--components-stresstest-info-cellule-size-gap-3)",
    ecartDuTitre: undefined,
  },
} as const;

interface CelluleProps {
  size: StressTestCelluleSize;
  selected: StressTestSelected;
  avecPuce: boolean;
  contenu: ReactNode;
}

function Cellule({ size, selected, avecPuce, contenu }: CelluleProps) {
  const cellule = (CELLULES as Record<string, (typeof CELLULES)[keyof typeof CELLULES] | undefined>)[
    `${size}/${selected}`
  ];
  // Diagnostic UCM_PIECE_SELECTION_NON_UNIQUE (variants[1].pieces[0] et [1]) :
  // « Layer « .Cellule » : une combinaison de ses propriétés de variante n’a aucune
  // variante, ou en a plusieurs. Le contrat ne dit pas quelle variante ce composant
  // interne montre pour cette combinaison. » Seule « large/true » est dans ce cas :
  // rien ne s'invente, la cellule ne se rend pas.
  if (!cellule) return null;

  return (
    <div
      style={{
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: cellule.ecart,
        paddingInline: "var(--components-stresstest-info-cellule-size-padding)",
        paddingBlock: "var(--components-stresstest-info-cellule-size-padding)",
        backgroundColor: cellule.fond,
        boxSizing: "border-box",
        borderStyle: "solid",
        borderTopWidth: 0,
        borderRightWidth: "var(--components-stresstest-info-cellule-size-stroke-right)",
        borderBottomWidth: "var(--components-stresstest-info-cellule-size-stroke-bottom)",
        borderLeftWidth: "var(--components-stresstest-info-cellule-size-stroke-left)",
        borderColor: "var(--components-stresstest-info-cellule-color-stroke)",
      }}
    >
      <div
        style={{
          alignSelf: "stretch",
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: cellule.ecartDuTitre,
        }}
      >
        {cellule.avecPuce && avecPuce ? <Puce /> : null}
        <div
          style={{
            ...TEXTE["label.medium"],
            color: "var(--components-stresstest-info-cellule-color-text)",
            fill: "var(--components-stresstest-info-cellule-color-text)",
          }}
        >
          Libellé
        </div>
      </div>
      {/*
        Diagnostic : « Layer « Contenu » : ce slot reçoit du contenu dans l’instance
        « .Cellule » du composant interne. Le développeur ne rendra pas ce contenu. »
        Le slot reçoit ce que l'appelant lui passe, rien par défaut.
      */}
      <div style={{ alignSelf: "stretch" }}>{contenu}</div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Pièce « .Pastille »  (axe etat : default, hover)
 * ------------------------------------------------------------------------- */

const CONTOUR_DE_LA_PASTILLE: Contour = {
  color: "var(--components-stresstest-info-pastille-color-border)",
  width: "var(--components-stresstest-info-pastille-size-stroke-weight)",
};

const CONTOUR_A_DE_LA_PASTILLE: Contour = {
  color: "var(--components-stresstest-info-pastille-color-a)",
  width: "var(--components-stresstest-info-pastille-size-stroke-weight)",
};

const PASTILLE_RACINE: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  gap: "var(--components-stresstest-info-pastille-size-gap)",
  paddingInline: "var(--components-stresstest-info-pastille-size-padding)",
  paddingBlock: "var(--components-stresstest-info-pastille-size-padding)",
  borderRadius: "var(--components-stresstest-info-pastille-size-radius)",
  alignSelf: "stretch",
};

const PASTILLE_CADRE: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  paddingInline: "var(--components-stresstest-info-pastille-size-padding-2)",
  paddingBlock: "var(--components-stresstest-info-pastille-size-padding)",
};

const PASTILLE_DOUBLONS: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  paddingInline: "var(--components-stresstest-info-pastille-size-padding-3)",
  paddingBlock: "var(--components-stresstest-info-pastille-size-padding-3)",
};

/** Peinture de la vue « default » (st7) : les clés de `paintPlacements` pp7 ou pp8. */
interface PeintureDeLaPastilleParDefaut {
  fond: string;
  cadre: string;
  texteDuBouton: string;
  texte: string;
  icone: string;
  contourDeLaRacine: Contour;
  contourDuQuatrieme: Contour;
  texteDuCinquieme: string;
  contourDuCinquieme: Contour;
}

/** Peinture de la vue « hover » (st6) : les clés de `paintPlacements` pp6 ou pp9. */
interface PeintureDeLaPastilleAuSurvol {
  fond: string;
  d: string;
  texteDuBouton: string;
  gris: string;
  texte: string;
  icone: string;
  contourDeLaRacine: Contour;
}

const COULEUR_DE_LA_PASTILLE = {
  fond: "var(--components-stresstest-info-pastille-color-background)",
  a: "var(--components-stresstest-info-pastille-color-a)",
  b: "var(--components-stresstest-info-pastille-color-b)",
  c: "var(--components-stresstest-info-pastille-color-c)",
  d: "var(--components-stresstest-info-pastille-color-d)",
  texteDuBouton: "var(--components-stresstest-info-pastille-color-text-btn)",
  texte: "var(--components-stresstest-info-pastille-color-text)",
  icone: "var(--components-stresstest-info-puce-color-icon)",
};

/** Vue de la variante « default » de la pièce, vue v9 (pp8) : ses propres peintures. */
const PASTILLE_PAR_DEFAUT_PROPRE: PeintureDeLaPastilleParDefaut = {
  fond: COULEUR_DE_LA_PASTILLE.fond,
  cadre: COULEUR_DE_LA_PASTILLE.a,
  texteDuBouton: COULEUR_DE_LA_PASTILLE.texteDuBouton,
  texte: COULEUR_DE_LA_PASTILLE.texte,
  icone: COULEUR_DE_LA_PASTILLE.icone,
  contourDeLaRacine: CONTOUR_DE_LA_PASTILLE,
  contourDuQuatrieme: CONTOUR_DE_LA_PASTILLE,
  texteDuCinquieme: COULEUR_DE_LA_PASTILLE.texte,
  contourDuCinquieme: CONTOUR_DE_LA_PASTILLE,
};

/** Vue posée par le variant « warning » (v7, pp7) : le cinquième calque reçoit la clé `b` et le contour `a`. */
const PASTILLE_PAR_DEFAUT_DE_WARNING: PeintureDeLaPastilleParDefaut = {
  fond: COULEUR_DE_LA_PASTILLE.fond,
  cadre: COULEUR_DE_LA_PASTILLE.a,
  texteDuBouton: COULEUR_DE_LA_PASTILLE.texteDuBouton,
  texte: COULEUR_DE_LA_PASTILLE.texte,
  icone: COULEUR_DE_LA_PASTILLE.icone,
  contourDeLaRacine: CONTOUR_DE_LA_PASTILLE,
  contourDuQuatrieme: CONTOUR_DE_LA_PASTILLE,
  texteDuCinquieme: COULEUR_DE_LA_PASTILLE.b,
  contourDuCinquieme: CONTOUR_A_DE_LA_PASTILLE,
};

/** Vue de la variante « hover » de la pièce, vue v10 (pp9) : ses propres peintures. */
const PASTILLE_AU_SURVOL_PROPRE: PeintureDeLaPastilleAuSurvol = {
  fond: COULEUR_DE_LA_PASTILLE.fond,
  d: COULEUR_DE_LA_PASTILLE.d,
  texteDuBouton: COULEUR_DE_LA_PASTILLE.texteDuBouton,
  gris: COULEUR_DE_LA_PASTILLE.c,
  texte: COULEUR_DE_LA_PASTILLE.texte,
  icone: COULEUR_DE_LA_PASTILLE.icone,
  contourDeLaRacine: CONTOUR_DE_LA_PASTILLE,
};

/** Vue posée par le variant « success » (v6, pp6) : le calque « Gris » reçoit la clé `a`. */
const PASTILLE_AU_SURVOL_DE_SUCCESS: PeintureDeLaPastilleAuSurvol = {
  fond: COULEUR_DE_LA_PASTILLE.fond,
  d: COULEUR_DE_LA_PASTILLE.d,
  texteDuBouton: COULEUR_DE_LA_PASTILLE.texteDuBouton,
  gris: COULEUR_DE_LA_PASTILLE.a,
  texte: COULEUR_DE_LA_PASTILLE.texte,
  icone: COULEUR_DE_LA_PASTILLE.icone,
  contourDeLaRacine: CONTOUR_DE_LA_PASTILLE,
};

function IconeColoree({ couleur, glyph, size }: { couleur: string; glyph: string; size: IconSize }) {
  return (
    <span style={{ display: "contents", color: couleur, fill: couleur }}>
      <Icon glyph={glyph} size={size} />
    </span>
  );
}

function PastilleParDefaut({
  peinture,
  icone,
}: {
  peinture: PeintureDeLaPastilleParDefaut;
  icone: ReactNode;
}) {
  return (
    <div
      style={{
        ...PASTILLE_RACINE,
        ...contourDansLaMiseEnPage(peinture.contourDeLaRacine),
        backgroundColor: peinture.fond,
      }}
    >
      <div style={{ ...PASTILLE_CADRE, backgroundColor: peinture.cadre }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texteDuBouton, fill: peinture.texteDuBouton }}>Cadre</div>
      </div>
      <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>titre</div>
      <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>sous titre</div>
      <div style={{ ...PASTILLE_DOUBLONS, ...contourDansLaMiseEnPage(peinture.contourDuQuatrieme) }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>doublon</div>
      </div>
      <div style={{ ...PASTILLE_DOUBLONS, ...contourDansLaMiseEnPage(peinture.contourDuCinquieme) }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texteDuCinquieme, fill: peinture.texteDuCinquieme }}>
          doublon
        </div>
      </div>
      {icone}
    </div>
  );
}

function PastilleAuSurvol({
  peinture,
  icone,
}: {
  peinture: PeintureDeLaPastilleAuSurvol;
  icone: ReactNode;
}) {
  return (
    <div
      style={{
        ...PASTILLE_RACINE,
        ...contourDansLaMiseEnPage(peinture.contourDeLaRacine),
        backgroundColor: peinture.fond,
      }}
    >
      <div style={{ ...PASTILLE_CADRE, backgroundColor: peinture.d }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texteDuBouton, fill: peinture.texteDuBouton }}>Cadre</div>
      </div>
      <div style={{ ...PASTILLE_DOUBLONS, backgroundColor: peinture.d }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texteDuBouton, fill: peinture.texteDuBouton }}>ajout</div>
      </div>
      <div style={{ ...PASTILLE_DOUBLONS, backgroundColor: peinture.gris }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texteDuBouton, fill: peinture.texteDuBouton }}>Gris</div>
      </div>
      <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>TITRE</div>
      <div style={{ ...PASTILLE_DOUBLONS, ...contourDansLaMiseEnPage(CONTOUR_DE_LA_PASTILLE) }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>doublon</div>
      </div>
      <div style={{ ...PASTILLE_DOUBLONS, ...contourDansLaMiseEnPage(CONTOUR_DE_LA_PASTILLE) }}>
        <div style={{ ...TEXTE["label.medium"], color: peinture.texte, fill: peinture.texte }}>doublon</div>
      </div>
      {icone}
    </div>
  );
}

/**
 * La pièce « .Pastille » dans un variant qui la contient. L'état se joue au
 * survol (`:hover`, selector du stateModel) : la vue « default » puis la vue « hover ».
 *
 * Diagnostics UCM_PIECE_APPARIEMENT_AMBIGU (variants[1].pieces[2] et variants[2].pieces[0]) :
 * « Layer « .Pastille » : cette instance change un layer dont un frère porte le même
 * nom. Le contrat ne dit pas lequel des deux layers reçoit la valeur dans les autres
 * variantes. » Les peintures que l'hôte pose sur les calques « doublons » ne valent donc
 * que dans la vue que son renvoi décrit ; l'autre état garde les peintures propres de la pièce.
 */
function Pastille({
  variant,
  glyph,
  size,
}: {
  variant: "success" | "warning";
  glyph: string;
  size: IconSize;
}) {
  const parDefaut = variant === "warning" ? PASTILLE_PAR_DEFAUT_DE_WARNING : PASTILLE_PAR_DEFAUT_PROPRE;
  const auSurvol = variant === "success" ? PASTILLE_AU_SURVOL_DE_SUCCESS : PASTILLE_AU_SURVOL_PROPRE;

  // Une seule occurrence de l'icône : la pièce n'en pose qu'une, et les deux vues
  // la reçoivent. Sa couleur est la même clé `icon` dans les quatre vues.
  const icone = <IconeColoree couleur={COULEUR_DE_LA_PASTILLE.icone} glyph={glyph} size={size} />;

  return (
    <div className="stresstest-pastille" style={{ alignSelf: "stretch", display: "flex", flexDirection: "column" }}>
      <div className="stresstest-pastille__defaut">
        <PastilleParDefaut peinture={parDefaut} icone={icone} />
      </div>
      <div className="stresstest-pastille__survol">
        <PastilleAuSurvol peinture={auSurvol} icone={icone} />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Composant
 * ------------------------------------------------------------------------- */

export function StressTest({
  variant = "info",
  badge: Badge,
  color = "primary",
  buttonAExposerVariant = "contained",
  // Axes non réglés : la coordonnée du renvoi (première cellule small/true, seconde small/false).
  size = "small",
  selected = "true",
  // Booléens non réglés : la valeur posée par le renvoi, jamais le `default` de l'hôte.
  avecPuce = false,
  contenu,
  cellule2Size = "small",
  cellule2Selected = "false",
  cellule2AvecPuce = true,
  cellule2Contenu,
  pastilleSize = "small",
  glyph,
  style,
  ...rest
}: StressTestProps) {
  const table = variant === "success" ? SUCCESS : variant === "warning" ? WARNING : INFO;

  // Les occurrences de dépendances s'écrivent par position de la cardinalité maximale ;
  // une occurrence absente de la vue courante se neutralise sur place.
  const alerte = (
    <Alert
      type={table.alerte.type}
      variant={table.alerte.variant}
      titre={table.alerte.titre}
      glyph={table.alerte.glyph}
      size="medium"
      icon
      title
      action
    >
      {table.alerte.description}
    </Alert>
  );

  const boutons = variant === "success" ? SUCCESS.boutons : variant === "info" ? INFO.boutons : [null, null, null];
  const bouton1 = boutons[0] ? <Button color={boutons[0].color} variant={boutons[0].variant} /> : null;
  const bouton2 = boutons[1] ? <Button color={boutons[1].color} variant={boutons[1].variant} /> : null;

  // Sept occurrences de TileLink, par position, dans chaque variant.
  const lien = table.tuilesLiens;
  const liens = [
    <TileLink key={0} variant={lien[0].variant} glyph={lien[0].glyph} size="large" href="#" />,
    <TileLink key={1} variant={lien[1].variant} glyph={lien[1].glyph} size="large" href="#" />,
    <TileLink key={2} variant={lien[2].variant} glyph={lien[2].glyph} size="large" href="#" />,
    <TileLink key={3} variant={lien[3].variant} glyph={lien[3].glyph} size="large" href="#" />,
    <TileLink key={4} variant={lien[4].variant} glyph={lien[4].glyph} size="large" href="#" />,
    <TileLink key={5} variant={lien[5].variant} glyph={lien[5].glyph} size="large" href="#" />,
    <TileLink key={6} variant={lien[6].variant} glyph={lien[6].glyph} size="large" href="#" />,
  ];

  // Troisième Button : « Button-a-exposer » dans « info » (color et variant exposés), le troisième
  // bouton d'« ActionsWrap » dans « success ».
  // Diagnostic : « Button-a-exposer » n’est que dans 1 variant sur 3 : « Variant=Info ». Dans
  // « Variant=Success » et « Variant=Warning », les propriétés exposées (« Color » et « Variant »)
  // n’ont donc aucun effet.
  const bouton3 =
    variant === "info" ? (
      <Button color={color} variant={buttonAExposerVariant} />
    ) : boutons[2] ? (
      <Button color={boutons[2].color} variant={boutons[2].variant} />
    ) : null;

  const racine: CSSProperties = {
    ...RACINE,
    ...contourDansLaMiseEnPage(table.contourBase),
    backgroundColor: table.fond,
    ...style,
  };

  // Une vue par variant, en branches d'un seul retour : ce sont des vues alternatives.
  return variant === "success" ? (
      <div {...rest} style={racine}>
        <Entete texte={SUCCESS.texte} description={SUCCESS.entete} />
        <div style={{ alignSelf: "stretch" }}>{alerte}</div>
        <GrilleDeTuiles lignes={SUCCESS.lignes} tuiles={SUCCESS.tuiles} couleur={SUCCESS.tuile} />
        <Colonnes
          colonnes={SUCCESS.colonnes}
          titre={SUCCESS.titre}
          description={SUCCESS.description}
          lien={SUCCESS.lien}
        />
        <Separateur couleur={SUCCESS.separateur} />
        <RangeeDeLiens liens={liens} />
        <Separateur couleur={SUCCESS.separateur} />
        <Echelle
          couleurs={SUCCESS.echelle}
          hauteur="var(--components-stresstest-success-scalewrap-size-height)"
          rayonGauche={{
            borderTopLeftRadius: "var(--components-stresstest-success-scalewrap-size-radius-top-left)",
            borderBottomLeftRadius: "var(--components-stresstest-success-scalewrap-size-radius-bottom-left)",
          }}
          rayonDroit={{
            borderTopRightRadius: "var(--components-stresstest-success-scalewrap-size-radius-top-right)",
            borderBottomRightRadius: "var(--components-stresstest-success-scalewrap-size-radius-bottom-right)",
          }}
        />
        <div
          style={{
            alignSelf: "stretch",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {bouton1}
          {bouton2}
          {bouton3}
        </div>
        <Cellule size={size} selected={selected} avecPuce={avecPuce} contenu={contenu} />
        <Cellule size={cellule2Size} selected={cellule2Selected} avecPuce={cellule2AvecPuce} contenu={cellule2Contenu} />
        <Pastille variant="success" glyph={glyph ?? GLYPHE_DE_LA_PASTILLE.success} size={pastilleSize} />
        {/* Instance-swap `badge` (défaut : Icon). */}
        {Badge ? <Badge glyph="square-dashed" size="extra-large" /> : <Icon glyph="square-dashed" size="extra-large" />}
      </div>
  ) : variant === "warning" ? (
      <div {...rest} style={racine}>
        <Entete texte={WARNING.texte} description={WARNING.entete} />
        <div style={{ alignSelf: "stretch" }}>{alerte}</div>
        <GrilleDeTuiles lignes={WARNING.lignes} tuiles={WARNING.tuiles} couleur={WARNING.tuile} />
        <Separateur couleur={WARNING.separateur} />
        <RangeeDeLiens liens={liens} />
        <div
          style={{
            position: "absolute",
            top: "13.63px",
            right: "13.63px",
            transform: "rotate(45deg)",
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            width: "var(--components-stresstest-warning-badge-size-width-height)",
            height: "var(--components-stresstest-warning-badge-size-width-height)",
            borderRadius: "var(--components-stresstest-warning-badge-size-radius)",
            backgroundColor: WARNING.pastilleFond,
            ...contourDansLaMiseEnPage(WARNING.pastilleContour),
          }}
        >
          <span
            style={{
              display: "inline-flex",
              transform: "rotate(-45deg)",
              color: WARNING.pastillePremierPlan,
              fill: WARNING.pastillePremierPlan,
            }}
          >
            <Icon glyph="circle-s" size="small" />
          </span>
        </div>
        <Pastille variant="warning" glyph={glyph ?? GLYPHE_DE_LA_PASTILLE.warning} size={pastilleSize} />
      </div>
  ) : (
    <div {...rest} style={racine}>
      <Entete texte={INFO.texte} description={INFO.entete} />
      <div style={{ alignSelf: "stretch" }}>{alerte}</div>
      <GrilleDeTuiles lignes={INFO.lignes} tuiles={INFO.tuiles} couleur={INFO.tuile} />
      <div
        style={{
          alignSelf: "stretch",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: "var(--components-stresstest-info-userinput-size-radius)",
          paddingLeft: "var(--components-stresstest-info-userinput-size-padding-left)",
          paddingRight: "var(--components-stresstest-info-userinput-size-padding-right)",
          paddingTop: "var(--components-stresstest-info-userinput-size-padding-top)",
          paddingBottom: "var(--components-stresstest-info-userinput-size-padding-bottom)",
          backgroundColor: INFO.saisieFond,
          ...contourDansLaMiseEnPage(INFO.saisieContour),
        }}
      >
        {bouton1}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            borderRadius: "var(--components-stresstest-info-userinput-size-radius-tag)",
            paddingInline: "var(--components-stresstest-info-userinput-size-padding-x-tag)",
            paddingBlock: "var(--components-stresstest-info-userinput-size-padding-y-tag)",
            backgroundColor: INFO.etiquetteFond,
          }}
        >
          <div style={{ ...TEXTE["label.medium"], color: INFO.etiquetteTexte, fill: INFO.etiquetteTexte }}>ou</div>
        </div>
        {bouton2}
      </div>
      <Colonnes colonnes={INFO.colonnes} titre={INFO.titre} description={INFO.description} lien={INFO.lien} />
      <Separateur couleur={INFO.separateur} />
      <RangeeDeLiens liens={liens} />
      <Echelle
        couleurs={INFO.echelle}
        hauteur="var(--components-stresstest-info-scalewrap-size-height)"
        rayonGauche={{
          borderTopLeftRadius: "var(--components-stresstest-info-scalewrap-size-radius-top-left)",
          borderBottomLeftRadius: "var(--components-stresstest-info-scalewrap-size-radius-bottom-left)",
        }}
        rayonDroit={{
          borderTopRightRadius: "var(--components-stresstest-info-scalewrap-size-radius-top-right)",
          borderBottomRightRadius: "var(--components-stresstest-info-scalewrap-size-radius-bottom-right)",
        }}
      />
      {bouton3}
      <Icon glyph="square-dashed" size="large" />
    </div>
  );
}
