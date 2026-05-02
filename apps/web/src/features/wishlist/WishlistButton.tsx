import { IconButton, Tooltip } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";
import { useListWishlist } from "@/hooks/wishlist/useListWishlist";
import { useAddToWishlist } from "@/hooks/wishlist/useAddToWishlist";
import { useRemoveFromWishlist } from "@/hooks/wishlist/useRemoveFromWishlist";
import { useMe } from "@/hooks/auth/useMe";

interface WishlistButtonProps {
  productId: number;
  size?: "small" | "medium" | "large";
  /** When true, the button has a frosted background suitable for sitting over an image. */
  onImage?: boolean;
}

export function WishlistButton({
  productId,
  size = "small",
  onImage,
}: WishlistButtonProps) {
  const { data: user } = useMe();
  const { data: list = [] } = useListWishlist();
  const has = list.some((p) => p.id === productId);
  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();
  const navigate = useNavigate();

  const isPending = addMutation.isPending || removeMutation.isPending;

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login", { state: { from: window.location.pathname } });
      return;
    }
    if (has) removeMutation.mutate(productId);
    else addMutation.mutate(productId);
  };

  return (
    <Tooltip title={!user ? "Sign in to save items" : has ? "Remove from wishlist" : "Save to wishlist"}>
      <IconButton
        size={size}
        onClick={onClick}
        disabled={isPending}
        aria-label={has ? "Remove from wishlist" : "Save to wishlist"}
        sx={{
          backgroundColor: onImage ? "rgba(255,255,255,0.92)" : "transparent",
          color: has ? "primary.main" : "text.primary",
          "&:hover": {
            backgroundColor: onImage ? "rgba(255,255,255,1)" : "rgba(0,0,0,0.04)",
          },
        }}
      >
        {has ? (
          <FavoriteIcon fontSize={size === "large" ? "medium" : "small"} />
        ) : (
          <FavoriteBorderIcon fontSize={size === "large" ? "medium" : "small"} />
        )}
      </IconButton>
    </Tooltip>
  );
}
