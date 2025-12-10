export interface MenuCategory {
  id: string;
  label: string;
}

export interface MenuSectionData {
  categoryId: string;
  title: string;
  description: string;
  /**
   * Represents a full-page menu image or a section image
   */
  imageUrls: string[]; 
}

export interface RestaurantConfig {
  name: string;
  whatsappNumber: string;
  currencySymbol: string;
  tableNumber?: string;
}