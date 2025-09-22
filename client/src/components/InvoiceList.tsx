import { useQuery } from "@tanstack/react-query";
import apiClient from "../api/axios";
import type { Invoice } from "../types";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

type InvoiceListProps = {
  onInvoiceSelect: (invoiceId: string) => void;
};

const fetchInvoices = async (): Promise<Invoice[]> => {
  const { data } = await apiClient.get("/api/invoices");
  await new Promise((resolve) => setTimeout(resolve, 500));
  return data;
};

const TableSkeleton = () => (
  <div className="space-y-2">
    <Skeleton className="h-10 w-full" />
    <Skeleton className="h-10 w-full" />
    <Skeleton className="h-10 w-full" />
    <Skeleton className="h-10 w-full" />
  </div>
);

const InvoiceList = ({ onInvoiceSelect }: InvoiceListProps) => {
  const {
    data: invoices,
    error,
    isLoading,
  } = useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: fetchInvoices,
  });

  if (isLoading) return <TableSkeleton />;
  if (error)
    return (
      <div className="text-red-500 font-medium">
        An error occurred: {error.message}
      </div>
    );

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-bold">Vendor</TableHead>
            <TableHead className="font-bold text-right">Amount</TableHead>
            <TableHead className="font-bold">Due Date</TableHead>
            <TableHead className="font-bold text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices?.map((invoice) => (
            <TableRow
              key={invoice.id}
              onClick={() => onInvoiceSelect(invoice.id)}
              className="cursor-pointer hover:bg-muted/50 transition-colors"
            >
              <TableCell className="font-medium">
                {invoice.vendor_name}
              </TableCell>
              <TableCell className="text-right">
                $
                {invoice.amount.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </TableCell>
              <TableCell>
                {new Date(invoice.due_date).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-center">
                <Badge
                  variant={invoice.paid ? "default" : "destructive"}
                  className={invoice.paid ? "bg-green-600" : ""}
                >
                  {invoice.paid ? "Paid" : "Pending"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default InvoiceList;
