
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { mockPayments } from '@/lib/data';
import { BadgeCheck, Download, FileWarning } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Payment, PaymentStatus } from '@/types';
import { Badge } from '@/components/ui/badge';

const statusStyles: { [key in PaymentStatus]: string } = {
  Paid: 'bg-green-500/10 text-green-500',
  Due: 'bg-yellow-500/10 text-yellow-500',
  Late: 'bg-red-500/10 text-red-500',
};

const statusIcons: { [key in PaymentStatus]: React.ReactNode } = {
    Paid: <BadgeCheck className="h-4 w-4" />,
    Due: <FileWarning className="h-4 w-4" />,
    Late: <FileWarning className="h-4 w-4" />,
};


export default function PaymentsHistoryPage() {
  const { user } = useAuth();
  const myPayments = mockPayments.filter(p => p.tenantId === user?.uid);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payment History</h1>
        <p className="text-muted-foreground">A record of all your rent payments.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Payments</CardTitle>
          <CardDescription>
            Browse your complete payment history.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myPayments.map((payment: Payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                  <TableCell className="font-medium">${payment.amount.toLocaleString()}</TableCell>
                  <TableCell>{payment.dueDate}</TableCell>
                   <TableCell>
                      <Badge className={statusStyles[payment.status]}>
                          {statusIcons[payment.status]}
                          {payment.status}
                      </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" disabled={payment.status !== 'Paid'}>
                      <Download className="mr-2 h-4 w-4" />
                      Download Receipt
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
               {myPayments.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        You have no payment history yet.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
