import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import type { IconSize } from "../Icon/Icon";
import "./Button.css";

export type ButtonColor =
  | "secondary"
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "danger";
export type ButtonVariant = "contained" | "outlined" | "text";
export type ButtonSize = "medium" | "large" | "small";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "children"> {
  /** Prop booléenne `disabled` : pilote l'état `disabled` (sélecteur `[disabled]`). */
  disabled?: boolean;
  /** Axe `color` du contrat. `secondary` : valeur par défaut (description du contrat). */
  color?: ButtonColor;
  /** Axe `variant` du contrat. */
  variant?: ButtonVariant;
  /** Prop `size`, exposée depuis la pièce `.sizeWrapperButton`. */
  size?: ButtonSize;
  /** Prop booléenne `label` : affiche ou masque le label. */
  label?: boolean;
  /** Prop booléenne `iconLeft` : affiche ou masque l'icône de gauche. */
  iconLeft?: boolean;
  /** Prop booléenne `iconRight` : affiche ou masque l'icône de droite. */
  iconRight?: boolean;
  /** Prop `iconLeftSize`, transmise à l'Icon de gauche. */
  iconLeftSize?: IconSize;
  /** Prop `glyph` (instance-swap) : icône de gauche. */
  glyph?: string;
  /** Prop `iconRightSize`, transmise à l'Icon de droite. */
  iconRightSize?: IconSize;
  /** Prop `iconRightGlyph` (instance-swap) : icône de droite. */
  iconRightGlyph?: string;
  /** Ajout applicatif : le texte du label (le contrat n'expose aucune prop de texte). */
  children?: ReactNode;
}

type Etat = "default" | "hover" | "focus" | "pressed" | "disabled";

const ETATS: readonly Etat[] = ["default", "hover", "focus", "pressed", "disabled"];

interface Contour {
  color: string;
  width: string;
}

/** Les `tokens` et `strokes` du renvoi `sizewrapperbutton`, et l'anneau de la pièce `ring`. */
interface Peinture {
  background?: string;
  foreground: string;
  border?: Contour;
  ring?: Contour;
}

/**
 * Table littérale des variants, dans l'ordre de `structure.variantAxes` :
 * color, variant, state. Chaque entrée recopie `variants[].pieces[].tokens` et
 * `strokes` ; toutes les `align` valent `inside`. Un champ absent signifie que
 * le contrat ne publie rien à peindre.
 */
const VARIANTS: Record<ButtonColor, Record<ButtonVariant, Record<Etat, Peinture>>> = {
  primary: {
    contained: {
      default: { background: "var(--components-button-color-primary-contained-default-background)", foreground: "var(--components-button-color-primary-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-primary-contained-hover-background)", foreground: "var(--components-button-color-primary-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-primary-contained-focus-background)", foreground: "var(--components-button-color-primary-contained-focus-foreground)", ring: { color: "var(--components-button-color-primary-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-primary-contained-pressed-background)", foreground: "var(--components-button-color-primary-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-primary-contained-disabled-background)", foreground: "var(--components-button-color-primary-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-primary-outlined-default-foreground)", border: { color: "var(--components-button-color-primary-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-primary-outlined-hover-background)", foreground: "var(--components-button-color-primary-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-primary-outlined-focus-foreground)", border: { color: "var(--components-button-color-primary-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-primary-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-primary-outlined-pressed-background)", foreground: "var(--components-button-color-primary-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-primary-outlined-disabled-foreground)", border: { color: "var(--components-button-color-primary-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-primary-text-default-foreground)" },
      hover: { background: "var(--components-button-color-primary-text-hover-background)", foreground: "var(--components-button-color-primary-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-primary-text-focus-foreground)", ring: { color: "var(--components-button-color-primary-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-primary-text-pressed-background)", foreground: "var(--components-button-color-primary-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-primary-text-disabled-foreground)" },
    },
  },
  secondary: {
    contained: {
      default: { background: "var(--components-button-color-secondary-contained-default-background)", foreground: "var(--components-button-color-secondary-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-secondary-contained-hover-background)", foreground: "var(--components-button-color-secondary-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-secondary-contained-focus-background)", foreground: "var(--components-button-color-secondary-contained-focus-foreground)", ring: { color: "var(--components-button-color-secondary-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-secondary-contained-pressed-background)", foreground: "var(--components-button-color-secondary-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-secondary-contained-disabled-background)", foreground: "var(--components-button-color-secondary-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-secondary-outlined-default-foreground)", border: { color: "var(--components-button-color-secondary-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-secondary-outlined-hover-background)", foreground: "var(--components-button-color-secondary-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-secondary-outlined-focus-foreground)", border: { color: "var(--components-button-color-secondary-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-secondary-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-secondary-outlined-pressed-background)", foreground: "var(--components-button-color-secondary-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-secondary-outlined-disabled-foreground)", border: { color: "var(--components-button-color-secondary-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-secondary-text-default-foreground)" },
      hover: { background: "var(--components-button-color-secondary-text-hover-background)", foreground: "var(--components-button-color-secondary-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-secondary-text-focus-foreground)", ring: { color: "var(--components-button-color-secondary-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-secondary-text-pressed-background)", foreground: "var(--components-button-color-secondary-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-secondary-text-disabled-foreground)" },
    },
  },
  info: {
    contained: {
      default: { background: "var(--components-button-color-info-contained-default-background)", foreground: "var(--components-button-color-info-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-info-contained-hover-background)", foreground: "var(--components-button-color-info-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-info-contained-focus-background)", foreground: "var(--components-button-color-info-contained-focus-foreground)", ring: { color: "var(--components-button-color-info-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-info-contained-pressed-background)", foreground: "var(--components-button-color-info-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-info-contained-disabled-background)", foreground: "var(--components-button-color-info-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-info-outlined-default-foreground)", border: { color: "var(--components-button-color-info-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-info-outlined-hover-background)", foreground: "var(--components-button-color-info-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-info-outlined-focus-foreground)", border: { color: "var(--components-button-color-info-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-info-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-info-outlined-pressed-background)", foreground: "var(--components-button-color-info-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-info-outlined-disabled-foreground)", border: { color: "var(--components-button-color-info-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-info-text-default-foreground)" },
      hover: { background: "var(--components-button-color-info-text-hover-background)", foreground: "var(--components-button-color-info-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-info-text-focus-foreground)", ring: { color: "var(--components-button-color-info-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-info-text-pressed-background)", foreground: "var(--components-button-color-info-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-info-text-disabled-foreground)" },
    },
  },
  success: {
    contained: {
      default: { background: "var(--components-button-color-success-contained-default-background)", foreground: "var(--components-button-color-success-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-success-contained-hover-background)", foreground: "var(--components-button-color-success-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-success-contained-focus-background)", foreground: "var(--components-button-color-success-contained-focus-foreground)", ring: { color: "var(--components-button-color-success-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-success-contained-pressed-background)", foreground: "var(--components-button-color-success-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-success-contained-disabled-background)", foreground: "var(--components-button-color-success-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-success-outlined-default-foreground)", border: { color: "var(--components-button-color-success-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-success-outlined-hover-background)", foreground: "var(--components-button-color-success-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-success-outlined-focus-foreground)", border: { color: "var(--components-button-color-success-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-success-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-success-outlined-pressed-background)", foreground: "var(--components-button-color-success-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-success-outlined-disabled-foreground)", border: { color: "var(--components-button-color-success-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-success-text-default-foreground)" },
      hover: { background: "var(--components-button-color-success-text-hover-background)", foreground: "var(--components-button-color-success-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-success-text-focus-foreground)", ring: { color: "var(--components-button-color-success-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-success-text-pressed-background)", foreground: "var(--components-button-color-success-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-success-text-disabled-foreground)" },
    },
  },
  warning: {
    contained: {
      default: { background: "var(--components-button-color-warning-contained-default-background)", foreground: "var(--components-button-color-warning-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-warning-contained-hover-background)", foreground: "var(--components-button-color-warning-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-warning-contained-focus-background)", foreground: "var(--components-button-color-warning-contained-focus-foreground)", ring: { color: "var(--components-button-color-warning-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-warning-contained-pressed-background)", foreground: "var(--components-button-color-warning-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-warning-contained-disabled-background)", foreground: "var(--components-button-color-warning-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-warning-outlined-default-foreground)", border: { color: "var(--components-button-color-warning-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-warning-outlined-hover-background)", foreground: "var(--components-button-color-warning-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-warning-outlined-focus-foreground)", border: { color: "var(--components-button-color-warning-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-warning-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-warning-outlined-pressed-background)", foreground: "var(--components-button-color-warning-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-warning-outlined-disabled-foreground)", border: { color: "var(--components-button-color-warning-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-warning-text-default-foreground)" },
      hover: { background: "var(--components-button-color-warning-text-hover-background)", foreground: "var(--components-button-color-warning-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-warning-text-focus-foreground)", ring: { color: "var(--components-button-color-warning-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-warning-text-pressed-background)", foreground: "var(--components-button-color-warning-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-warning-text-disabled-foreground)" },
    },
  },
  danger: {
    contained: {
      default: { background: "var(--components-button-color-danger-contained-default-background)", foreground: "var(--components-button-color-danger-contained-default-foreground)" },
      hover: { background: "var(--components-button-color-danger-contained-hover-background)", foreground: "var(--components-button-color-danger-contained-hover-foreground)" },
      focus: { background: "var(--components-button-color-danger-contained-focus-background)", foreground: "var(--components-button-color-danger-contained-focus-foreground)", ring: { color: "var(--components-button-color-danger-contained-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-danger-contained-pressed-background)", foreground: "var(--components-button-color-danger-contained-pressed-foreground)" },
      disabled: { background: "var(--components-button-color-danger-contained-disabled-background)", foreground: "var(--components-button-color-danger-contained-disabled-foreground)" },
    },
    outlined: {
      default: { foreground: "var(--components-button-color-danger-outlined-default-foreground)", border: { color: "var(--components-button-color-danger-outlined-default-border)", width: "var(--components-button-size-stroke-weight)" } },
      hover: { background: "var(--components-button-color-danger-outlined-hover-background)", foreground: "var(--components-button-color-danger-outlined-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-danger-outlined-focus-foreground)", border: { color: "var(--components-button-color-danger-outlined-focus-border)", width: "var(--components-button-size-stroke-weight)" }, ring: { color: "var(--components-button-color-danger-outlined-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-danger-outlined-pressed-background)", foreground: "var(--components-button-color-danger-outlined-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-danger-outlined-disabled-foreground)", border: { color: "var(--components-button-color-danger-outlined-disabled-border)", width: "var(--components-button-size-stroke-weight)" } },
    },
    text: {
      default: { foreground: "var(--components-button-color-danger-text-default-foreground)" },
      hover: { background: "var(--components-button-color-danger-text-hover-background)", foreground: "var(--components-button-color-danger-text-hover-foreground)" },
      focus: { foreground: "var(--components-button-color-danger-text-focus-foreground)", ring: { color: "var(--components-button-color-danger-text-focus-ring)", width: "var(--layout-stroke-ring-weight)" } },
      pressed: { background: "var(--components-button-color-danger-text-pressed-background)", foreground: "var(--components-button-color-danger-text-pressed-foreground)" },
      disabled: { foreground: "var(--components-button-color-danger-text-disabled-foreground)" },
    },
  },
};

/**
 * Dimensions de la pièce `.sizeWrapperButton`, par taille (vues st3, st5, st6).
 * La hauteur est aussi celle du slot `sizewrapperbutton` de l'hôte : le slot
 * porte `size.height = components.button.size.medium.height`, égal à la
 * hauteur de la variante citée (medium), donc remplacé par celle de la
 * variante résolue.
 */
const TAILLES: Record<
  ButtonSize,
  { height: string; gap: string; paddingX: string; paddingY: string; radius: string }
> = {
  medium: {
    height: "var(--components-button-size-medium-height)",
    gap: "var(--components-button-size-medium-gap)",
    paddingX: "var(--components-button-size-medium-padding-x)",
    paddingY: "var(--components-button-size-medium-padding-y)",
    radius: "var(--components-button-size-radius)",
  },
  large: {
    height: "var(--components-button-size-large-height)",
    gap: "var(--components-button-size-large-gap)",
    paddingX: "var(--components-button-size-large-padding-x)",
    paddingY: "var(--components-button-size-large-padding-y)",
    radius: "var(--components-button-size-radius)",
  },
  small: {
    height: "var(--components-button-size-small-height)",
    gap: "var(--components-button-size-small-gap)",
    paddingX: "var(--components-button-size-small-padding-x)",
    paddingY: "var(--components-button-size-small-padding-y)",
    radius: "var(--components-button-size-radius)",
  },
};

/** Style de texte `label.large` (usage `ty1` sur le slot `label`). */
const TYPOGRAPHIE_LABEL: CSSProperties = {
  fontFamily: "var(--primitives-fontfamily-base)",
  fontSize: "var(--typography-label-large-font-size)",
  fontWeight: "var(--typography-label-large-font-weight)",
  lineHeight: "var(--typography-label-large-line-height)",
  letterSpacing: "var(--typography-label-large-letter-spacing)",
  alignContent: "center",
};

export function Button({
  disabled = false,
  color = "secondary",
  variant = "contained",
  size = "medium",
  label = true,
  iconLeft = true,
  iconRight = true,
  iconLeftSize = "medium",
  glyph = "arrow-left-long",
  iconRightSize = "medium",
  iconRightGlyph = "arrow-right-long",
  children = "Label",
  ...natifs
}: ButtonProps) {
  const peintures = VARIANTS[color][variant];
  const taille = TAILLES[size];

  // Une propriété personnalisée par état et par rôle : Button.css choisit
  // l'état effectif par les sélecteurs publiés et la précédence du contrat.
  const proprietes: Record<string, string> = {};
  for (const etat of ETATS) {
    const peinture = peintures[etat];
    if (peinture.background) proprietes[`--ucm-bg-${etat}`] = peinture.background;
    proprietes[`--ucm-fg-${etat}`] = peinture.foreground;
    if (peinture.border) {
      proprietes[`--ucm-bc-${etat}`] = peinture.border.color;
      proprietes[`--ucm-bw-${etat}`] = peinture.border.width;
    }
  }
  const anneau = peintures.focus.ring;
  if (anneau) {
    proprietes["--ucm-rc"] = anneau.color;
    proprietes["--ucm-rw"] = anneau.width;
  }

  const piece: CSSProperties = {
    height: taille.height,
    gap: taille.gap,
    paddingInline: taille.paddingX,
    paddingBlock: taille.paddingY,
    borderRadius: taille.radius,
  };

  return (
    <button
      {...natifs}
      className="ucm-button"
      disabled={disabled}
      style={{ ...proprietes, ...natifs.style } as CSSProperties}
    >
      <span aria-hidden="true" className="ucm-button__anneau" />
      <span className="ucm-button__piece" style={piece}>
        {iconLeft ? (
          <span className="ucm-button__icone">
            <Icon size={iconLeftSize} glyph={glyph} />
          </span>
        ) : null}
        {label ? <span style={TYPOGRAPHIE_LABEL}>{children}</span> : null}
        {iconRight ? (
          <span className="ucm-button__icone">
            <Icon size={iconRightSize} glyph={iconRightGlyph} />
          </span>
        ) : null}
      </span>
    </button>
  );
}
