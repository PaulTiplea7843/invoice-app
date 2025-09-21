import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InvoiceList from '../components/InvoiceList';
import InvoiceDetailModal from '../components/InvoiceDetailModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut } from 'lucide-react'; // Icon for the logout button

const InvoicesPage = () => {
  const navigate = useNavigate();
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    navigate('/login');
  };

  const handleInvoiceSelect = (invoiceId: string) => {
    setSelectedInvoiceId(invoiceId);
  };

  const handleCloseModal = () => {
    setSelectedInvoiceId(null);
  };

  return (
    <div className="bg-muted/40 min-h-screen w-full p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Invoices Dashboard
          </h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </header>

        {/* Main Content Card */}
        <Card>
          <CardHeader>
            <CardTitle>Your Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <InvoiceList onInvoiceSelect={handleInvoiceSelect} />
          </CardContent>
        </Card>
      </div>

      {/* Modal remains outside the main layout flow */}
      <InvoiceDetailModal
        invoiceId={selectedInvoiceId}
        isOpen={!!selectedInvoiceId}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default InvoicesPage;