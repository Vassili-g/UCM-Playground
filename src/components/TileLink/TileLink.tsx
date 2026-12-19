import type { AnchorHTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import type { IconSize } from "../Icon/Icon";
import "./TileLink.css";

export type TileLinkVariant = "info" | "success";

export interface TileLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  variant?: TileLinkVariant;
  /** Taille de l'icône (source : Icon.size). Défaut de l'échantillon : large. */
  size?: IconSize;
  /** Glyphe de l'icône (source : Icon.glyph). */
  glyph?: string;
  /** Nom d'icône modifiable (runtimeProp de l'icône) ; repli : square-dashed. */
  iconName?: string;
}

export function TileLink({
  variant = "info",
  size = "large",
  glyph,
  iconName,
  className,
  ...rest
}: TileLinkProps) {
  return (
    <a
      {...rest}
      className={className ? `tilelink ${className}` : "tilelink"}
      data-variant={variant}
    >
      <span className="tilelink__icon">
        <Icon size={size} glyph={iconName ?? glyph ?? "square-dashed"} />
      </span>
    </a>
  );
}
