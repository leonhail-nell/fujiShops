import { useMutation } from "@tanstack/react-query";
import { previewCheckout } from "@/api/checkout/previewCheckout";

export function usePreviewCheckout() {
  return useMutation({
    mutationFn: previewCheckout,
  });
}
