import type { CSSProperties } from "react";
import { Icone } from "../../Icone";

export type IconSize = "small" | "medium" | "large" | "extra-large";

export interface IconProps {
  /** Axe `size` du contrat. */
  size?: IconSize;
  /** Prop `glyph` (instance-swap) : nom de l'icône, `square-dashed` par défaut. */
  glyph?: string;
}

/** Table littérale des variants, dans l'ordre de `structure.variantAxes` (size). */
const VARIANTS: Record<
  IconSize,
  { width: string; height: string; icon: string }
> = {
  small: {
    width: "var(--components-icon-size-sm)",
    height: "var(--components-icon-size-sm)",
    icon: "var(--components-icon-color-icon)",
  },
  medium: {
    width: "var(--components-icon-size-base)",
    height: "var(--components-icon-size-base)",
    icon: "var(--components-icon-color-icon)",
  },
  large: {
    width: "var(--components-icon-size-lg)",
    height: "var(--components-icon-size-lg)",
    icon: "var(--components-icon-color-icon)",
  },
  "extra-large": {
    width: "var(--components-icon-size-xl)",
    height: "var(--components-icon-size-xl)",
    icon: "var(--components-icon-color-icon)",
  },
};

export function Icon({ size = "medium", glyph = "square-dashed" }: IconProps) {
  const variant = VARIANTS[size];

  const root: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: variant.width,
    height: variant.height,
  };

  const slot: CSSProperties = {
    alignSelf: "stretch",
    flexGrow: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: variant.icon,
    fill: variant.icon,
  };

  return (
    <div style={root}>
      <div style={slot}>
        <Icone nom={glyph} taille={variant.width} />
      </div>
    </div>
  );
}
