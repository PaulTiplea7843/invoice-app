import { useQuery } from "@tanstack/react-query";
import apiClient from "../api/axios";
import type { Invoice } from "../types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, DollarSign, Info } from "lucide-react";

type InvoiceDetailModalProps = {
  invoiceId: string | null;
  isOpen: boolean;
  onClose: () => void;
};

const fetchInvoiceById = async (id: string): Promise<Invoice> => {
  const { data } = await apiClient.get(`/api/invoices/${id}`);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return data;
};

const ModalSkeleton = () => (
  <div className="space-y-4 pt-4">
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
    <Separator />
    <div className="grid grid-cols-2 gap-4">
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
    </div>
    <Skeleton className="h-12 w-full" />
  </div>
);

const InvoiceDetailModal = ({
  invoiceId,
  isOpen,
  onClose,
}: InvoiceDetailModalProps) => {
  const {
    data: invoice,
    error,
    isLoading,
  } = useQuery<Invoice>({
    queryKey: ["invoice", invoiceId],
    queryFn: () => fetchInvoiceById(invoiceId!),
    enabled: !!invoiceId,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Invoice Details</DialogTitle>
        </DialogHeader>

        {isLoading && <ModalSkeleton />}
        {error && (
          <div className="text-red-500 p-4">Error: {error.message}</div>
        )}

        {invoice && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-gray-800">
                {invoice.vendor_name}
              </span>
              <Badge
                variant={invoice.paid ? "default" : "destructive"}
                className={
                  invoice.paid ? "bg-green-600 text-base" : "text-base"
                }
              >
                {invoice.paid ? "Paid" : "Pending"}
              </Badge>
            </div>
            <Separator />
            <div className="grid gap-3 text-sm">
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 mr-3 text-gray-500" />
                <span className="font-semibold mr-2">Amount:</span>
                <span className="text-gray-700">
                  $
                  {invoice.amount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex items-center">
                <CalendarDays className="h-5 w-5 mr-3 text-gray-500" />
                <span className="font-semibold mr-2">Due Date:</span>
                <span className="text-gray-700">
                  {new Date(invoice.due_date).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="bg-muted/70 p-3 rounded-md">
              <div className="flex items-start">
                <Info className="h-5 w-5 mr-3 mt-1 text-gray-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Description:</p>
                  <p className="text-gray-700">{invoice.description}</p>
                </div>
              </div>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceDetailModal;
