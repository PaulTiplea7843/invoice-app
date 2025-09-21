export interface Invoice {
    id: string; // Or number, depending on your DB schema
    vendor_name: string;
    amount: number;
    due_date: string; // Dates often come as ISO strings
    description: string;
    paid: boolean;
  }