import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import type { ButtonColor } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import type { IconSize } from "../Icon/Icon";

export type AlertType = "info" | "success" | "warning" | "danger";
export type AlertVariant = "filled" | "outlined";

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Axe `type` du contrat. */
  type?: AlertType;
  /** Axe `variant` du contrat. */
  variant?: AlertVariant;
  /** Prop booléenne `title` : affiche ou masque le titre. */
  title?: boolean;
  /** Prop booléenne `action` : affiche ou masque le bouton d'action. */
  action?: boolean;
  /** Prop booléenne `icon` : affiche ou masque l'icône. */
  icon?: boolean;
  /** Prop `size`, exposée depuis l'Icon du slot `icon`. */
  size?: IconSize;
  /** Prop `glyph` (instance-swap), exposée depuis l'Icon du slot `icon`. L'icône étant `strict`, le contrat impose `figmaName` : la valeur n'est pas appliquée. */
  glyph?: string;
  /** Ajout applicatif : le texte du titre (le contrat n'expose aucune prop de texte). */
  titre?: ReactNode;
  /** Ajout applicatif : le texte du libellé du bouton d'action. */
  libelleAction?: ReactNode;
  /** Ajout applicatif : le texte de la description. */
  children?: ReactNode;
}

interface Contour {
  color: string;
  width: string;
}

/** Les `tokens` et `strokes` du renvoi, plus l'icône `strict` de la vue et la couleur du bouton d'action de l'échantillon. */
interface Peinture {
  background?: string;
  foreground: string;
  border?: Contour;
  icone: string;
  bouton: ButtonColor;
}

/**
 * Table littérale des variants, dans l'ordre de `structure.variantAxes` :
 * type, variant. Chaque entrée recopie `variants[].tokens` et `strokes`
 * (toutes les `align` valent `inside`), l'icône de `viewIcons` de sa vue et la
 * couleur du Button de son échantillon. Un champ absent signifie que le contrat
 * ne publie rien à peindre.
 */
const VARIANTS: Record<AlertType, Record<AlertVariant, Peinture>> = {
  info: {
    filled: {
      background: "var(--components-alert-color-info-filled-background)",
      foreground: "var(--components-alert-color-info-filled-foreground)",
      icone: "circle-info",
      bouton: "info",
    },
    outlined: {
      foreground: "var(--components-alert-color-info-outlined-foreground)",
      border: { color: "var(--components-alert-color-info-outlined-foreground)", width: "var(--components-alert-size-stroke-weight)" },
      icone: "circle-info",
      bouton: "info",
    },
  },
  success: {
    filled: {
      background: "var(--components-alert-color-success-filled-background)",
      foreground: "var(--components-alert-color-success-filled-foreground)",
      icone: "circle-check",
      bouton: "success",
    },
    outlined: {
      foreground: "var(--components-alert-color-success-outlined-foreground)",
      border: { color: "var(--components-alert-color-success-outlined-foreground)", width: "var(--components-alert-size-stroke-weight)" },
      icone: "circle-check",
      bouton: "success",
    },
  },
  warning: {
    filled: {
      background: "var(--components-alert-color-warning-filled-background)",
      foreground: "var(--components-alert-color-warning-filled-foreground)",
      icone: "triangle-exclamation",
      bouton: "warning",
    },
    outlined: {
      foreground: "var(--components-alert-color-warning-outlined-foreground)",
      border: { color: "var(--components-alert-color-warning-outlined-foreground)", width: "var(--components-alert-size-stroke-weight)" },
      icone: "triangle-exclamation",
      bouton: "warning",
    },
  },
  danger: {
    filled: {
      background: "var(--components-alert-color-danger-filled-background)",
      foreground: "var(--components-alert-color-danger-filled-foreground)",
      icone: "triangle-exclamation",
      bouton: "danger",
    },
    outlined: {
      foreground: "var(--components-alert-color-danger-outlined-foreground)",
      border: { color: "var(--components-alert-color-danger-outlined-foreground)", width: "var(--components-alert-size-stroke-weight)" },
      icone: "triangle-exclamation",
      bouton: "danger",
    },
  },
};

/** Style de texte `body.large` (usage `ty1` sur le slot `label.label`). */
const TYPOGRAPHIE_TITRE: CSSProperties = {
  fontFamily: "var(--primitives-fontfamily-base)",
  fontSize: "var(--typography-body-large-font-size)",
  fontWeight: "var(--typography-body-large-font-weight)",
  lineHeight: "var(--typography-body-large-line-height)",
  letterSpacing: "var(--typography-body-large-letter-spacing)",
};

/** Style de texte `body.small` (usage `ty1` sur le slot `label.label-2`). */
const TYPOGRAPHIE_DESCRIPTION: CSSProperties = {
  fontFamily: "var(--primitives-fontfamily-base)",
  fontSize: "var(--typography-body-small-font-size)",
  fontWeight: "var(--typography-body-small-font-weight)",
  lineHeight: "var(--typography-body-small-line-height)",
  letterSpacing: "var(--typography-body-small-letter-spacing)",
};

export function Alert({
  type = "info",
  variant = "filled",
  title = true,
  action = true,
  icon = true,
  size,
  titre = "Titre",
  libelleAction,
  children = "Description",
  style,
  ...natifs
}: AlertProps) {
  const peinture = VARIANTS[type][variant];

  const racine: CSSProperties = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
    height: "fit-content",
    gap: "var(--components-alert-size-gap)",
    paddingInline: "var(--components-alert-size-padding-x)",
    paddingBlock: "var(--components-alert-size-padding-y)",
    borderRadius: "var(--components-alert-size-radius)",
    backgroundColor: peinture.background,
    color: peinture.foreground,
    fill: peinture.foreground,
    // Contour sans `inLayout` : dessiné vers l'intérieur, hors de la boîte.
    boxShadow: peinture.border
      ? `inset 0 0 0 ${peinture.border.width} ${peinture.border.color}`
      : undefined,
  };

  // Contour de secours en couleurs forcées : il remplace `box-shadow`.
  const contourDeSecours: CSSProperties | undefined = peinture.border
    ? {
        outline: `${peinture.border.width} solid transparent`,
        outlineOffset: `calc(${peinture.border.width} * -1)`,
      }
    : undefined;

  const libelle: CSSProperties = {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
  };

  const actionSlot: CSSProperties = {
    alignSelf: "stretch",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div {...natifs} className={natifs.className} style={{ ...racine, ...contourDeSecours, ...style }}>
      {icon ? (
        <span
          style={{
            display: "inline-flex",
            color: peinture.foreground,
            fill: peinture.foreground,
          }}
        >
          <Icon size={size} glyph={peinture.icone} />
        </span>
      ) : null}
      <div style={libelle}>
        {title ? (
          <span
            style={{ ...TYPOGRAPHIE_TITRE, color: peinture.foreground, fill: peinture.foreground }}
          >
            {titre}
          </span>
        ) : null}
        <span
          style={{ ...TYPOGRAPHIE_DESCRIPTION, color: peinture.foreground, fill: peinture.foreground }}
        >
          {children}
        </span>
      </div>
      <div style={actionSlot}>
        {action ? (
          <Button color={peinture.bouton} variant="text">
            {libelleAction}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
