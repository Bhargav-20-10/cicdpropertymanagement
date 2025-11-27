
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockPayments } from '@/lib/data';
import { Payment, PaymentStatus } from '@/types';
import { Download, FileWarning, BadgeCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';

const statusStyles: { [key in PaymentStatus]: string } = {
  Paid: 'text-green-500',
  Due: 'text-yellow-500',
  Late: 'text-red-500',
};

const statusIcons: { [key in PaymentStatus]: React.ReactNode } = {
    Paid: <BadgeCheck className="h-4 w-4" />,
    Due: <FileWarning className="h-4 w-4" />,
    Late: <FileWarning className="h-4 w-4 text-red-500" />,
};


export default function PaymentsPage() {
    
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Track and manage all rent payments.</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Rent Roll</CardTitle>
          <CardDescription>A complete history of all rent transactions.</CardDescription>
        </CardHeader>
        <CardContent>
             <div className="mb-4 flex items-center justify-between gap-4">
                <Input placeholder="Search by tenant or address..." className="max-w-sm" />
                <Select defaultValue="all">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="Paid">Paid</SelectItem>
                        <SelectItem value="Due">Due</SelectItem>
                        <SelectItem value="Late">Late</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Tenant</TableHead>
                        <TableHead>Property Address</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockPayments.map((payment: Payment) => (
                        <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.tenantName}</TableCell>
                            <TableCell>{payment.propertyAddress}</TableCell>
                            <TableCell>${payment.amount.toLocaleString()}</TableCell>
                            <TableCell>{payment.dueDate}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={statusStyles[payment.status]}>
                                    {statusIcons[payment.status]}
                                    {payment.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button variant="outline" size="sm">
                                    Send Reminder
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
