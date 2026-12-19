import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/inquiry";

import { WhatsAppIcon } from "./BrandIcons";

/** Opens WhatsApp in a new tab with the given message pre-filled. */
export function WhatsAppButton({
  message,
  children,
  ...props
}: { message?: string } & Omit<ButtonProps, "asChild" | "variant">) {
  return (
    <Button asChild variant="whatsapp" {...props}>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
}
