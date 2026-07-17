export const CONTACT = {
  whatsappNumber: "593962927245",
  whatsappDisplay: "+593 96 292 7245",
  defaultMessage:
    "Hola Julián, visité tu sitio web y me gustaría conversar sobre una solución tecnológica para mi negocio.",
};

export function createWhatsAppUrl(message = CONTACT.defaultMessage) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
