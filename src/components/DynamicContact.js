"use client";

import { useStore } from "@/context/StoreContext";

export function WhatsAppLink({ message = "", children, ...props }) {
  const { getWhatsAppUrl } = useStore();

  return (
    <a
      href={getWhatsAppUrl(message)}
      data-whatsapp-link=""
      data-whatsapp-text={message || undefined}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}

export function PhoneText({ className }) {
  const { contact } = useStore();

  return (
    <span data-phone="" suppressHydrationWarning className={className}>
      {contact.phone}
    </span>
  );
}

export function PhoneLink({ usePhoneAsText = false, children, ...props }) {
  const { contact } = useStore();

  return (
    <a
      href={`tel:${contact.tel}`}
      data-phone-link=""
      {...(usePhoneAsText ? { "data-phone-text": "" } : {})}
      {...props}
    >
      {usePhoneAsText ? contact.phone : children}
    </a>
  );
}
