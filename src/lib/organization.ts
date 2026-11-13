/**
 * Single source of truth for the organisation's public identity details.
 * Every page that shows the physical address must import it from here so the
 * footer, the contact page and any future page always agree.
 */
export const ORG_ADDRESS_LINES = [
  "Blvd Sake, 363 Avenue De Goma",
  "Q. Himbi, Goma, DRC",
  "Réf. Marché Alanine, Station service Mugabo, Building MB 1er Niveau",
] as const;

export const ORG_ADDRESS = ORG_ADDRESS_LINES.join(", ");

export const ORG_EMAIL = "info@elikiafrika.org";
export const ORG_PHONE_DISPLAY = "+243 993 755 270";
export const ORG_PHONE_HREF = "tel:+243993755270";
