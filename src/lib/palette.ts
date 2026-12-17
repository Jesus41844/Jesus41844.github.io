/**
 * Un color por proyecto. Es el codigo que la pagina entera usa para decir
 * lo mismo dos veces: el bloque en la rejilla de la barra lateral y la regla de color
 * del proyecto.
 *
 * Los nombres son los de alta tinta magnetica: siete tintas que sobreviven
 * a una impresora y a un monitor.
 */
export const projectColor: Record<string, string> = {
  'horarios-greb': 'amber',
  mermelab: 'moss',
  'registro-qr': 'plum',
  'verificador-hackathon': 'teal',
  vision: 'rust',
  'ideashare-key': 'indigo',
  'apps-ipad': 'olive',
} as const;

export type ColorName = 'amber' | 'moss' | 'plum' | 'teal' | 'rust' | 'indigo' | 'olive';

/** Etiqueta corta para la leyenda de la rejilla. */
export const colorLabel: Record<ColorName, string> = {
  amber: 'Horarios',
  moss: 'MermeLAB',
  plum: 'QR',
  teal: 'Verificador',
  rust: 'Vision',
  indigo: 'IdeaShare',
  olive: 'iPad',
};
