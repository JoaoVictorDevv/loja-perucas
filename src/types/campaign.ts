export interface Campaign {
  id: string;
  title: string;
  subtitle?: string;
  text?: string;
  desktopImage: string;
  mobileImage?: string;
  buttonText?: string;
  buttonLink?: string;
  startDate?: string; // ISO date string
  endDate?: string;   // ISO date string
  isActive: boolean;
  priority?: number;  // Maior número = maior prioridade
  taggedProductIds?: string[]; // IDs de produtos com badge especial dessa campanha
}
