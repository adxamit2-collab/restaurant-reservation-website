export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Main' | 'Grill' | 'Vegetarian' | 'Dessert';
  spicy?: boolean;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  date: string;
  guests: string;
  time: string;
}

export interface ConfirmedReservation extends ReservationFormData {
  confirmedAt: string;
}
