import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import {
  placeholderImage,
  type PlaceholderColor,
} from "@/utils/placeholder";

interface SVGImageProps {
  label: string;
  color?: PlaceholderColor;
  width?: number;
  height?: number;
  ratio?: string; // e.g. "1 / 1", "4 / 3"
  sx?: SxProps<Theme>;
  rounded?: boolean;
}

/**
 * Drop-in product image component. Generates an inline SVG placeholder so the
 * UI never shows a broken image — when real product photography is wired up
 * later, this is the seam to replace.
 */
export function SVGImage({
  label,
  color = "crimson",
  width = 800,
  height = 800,
  ratio = "1 / 1",
  rounded = true,
  sx,
}: SVGImageProps) {
  const src = placeholderImage({ width, height, label, color });

  return (
    <Box
      sx={{
        width: "100%",
        aspectRatio: ratio,
        overflow: "hidden",
        borderRadius: rounded ? 2 : 0,
        backgroundColor: "rgba(0,0,0,0.04)",
        ...sx,
      }}
    >
      <Box
        component="img"
        src={src}
        alt={label}
        loading="lazy"
        sx={{
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
        }}
      />
    </Box>
  );
}
