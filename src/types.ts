export enum OrderStep {
  HOME = 'HOME',
  ENTRY = 'ENTRY',
  MEAL_SELECTION = 'MEAL_SELECTION',
  INVOICE = 'INVOICE',
  PAYMENT = 'PAYMENT',
  SUCCESS = 'SUCCESS',
}

export interface MealOption {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface OrderData {
  agencyName: string;
  mealCount: number;
  roomNumber: string;
  phoneNumber: string;
  selectedMealId?: string;
  invoiceInfo?: {
    companyName: string;
    taxId: string;
    email: string;
    bankName?: string;
    bankAccount?: string;
    address?: string;
    phone?: string;
  };
}

export interface DeliveryTask {
  id: string;
  companyName: string;
  room: string;
  mealName: string;
  count: number;
  status: 'pending' | 'delivered';
  time?: string;
}

export interface InvoiceTask {
  id: string;
  companyName: string;
  orderId: string;
  time: string;
  amount: number;
  status: 'pending' | 'completed';
}
