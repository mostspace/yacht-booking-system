export interface Booking {
  id: string;
  customer_name: string;
  yacht_name: string;
  start_date: string; // ISO date string
  end_date: string; // ISO date string
  price: number;
}

export interface CreateBookingRequest {
  customer_name: string;
  yacht_name: string;
  start_date: string;
  end_date: string;
  price: number;
}

