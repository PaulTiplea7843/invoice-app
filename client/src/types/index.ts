export interface Invoice {
    id: string;
    vendor_name: string;
    amount: number;
    due_date: string; 
    description: string;
    paid: boolean;
  }