
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Wallet, Wrench, PlusCircle, Building } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { mockPayments, mockMaintenance } from '@/lib/data';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MaintenanceRequest, MaintenanceStatus, Payment, PaymentStatus } from '@/types';

const paymentStatusStyles: { [key in PaymentStatus]: string } = {
  Paid: 'bg-green-500/10 text-green-500',
  Due: 'bg-yellow-500/10 text-yellow-500',
  Late: 'bg-red-500/10 text-red-500',
};

const maintenanceStatusStyles: { [key in MaintenanceStatus]: string } = {
  Pending: 'bg-yellow-500/10 text-yellow-500',
  'In Progress': 'bg-blue-500/10 text-blue-500',
  Completed: 'bg-green-500/10 text-green-500',
};


export default function TenantDashboardPage() {
    const { user } = useAuth();
    
    if (!user) {
        return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    const myPayments = mockPayments.filter(p => p.tenantId === user.uid);
    const nextPayment = myPayments.find(p => p.status === 'Due' || p.status === 'Late');
    const openMaintenance = mockMaintenance.filter(m => m.tenantId === user.uid && m.status !== 'Completed');

  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Tenant Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.name}. Manage your lease, payments, and maintenance requests.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Rent Payment</CardTitle>
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {nextPayment ? (
                        <>
                            <div className="text-2xl font-bold">${nextPayment.amount.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">Due on {nextPayment.dueDate}</p>
                        </>
                    ) : (
                         <>
                            <div className="text-2xl font-bold">All Paid Up!</div>
                            <p className="text-xs text-muted-foreground">No upcoming payments due.</p>
                        </>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Open Maintenance</CardTitle>
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{openMaintenance.length}</div>
                    <p className="text-xs text-muted-foreground">Requests currently in progress.</p>
                </CardContent>
            </Card>
             <Card className="flex flex-col items-center justify-center bg-primary/5 border-dashed border-primary/50 hover:bg-primary/10 transition-colors">
                <CardContent className="pt-6 text-center">
                    <Button asChild variant="ghost" className="h-auto p-0">
                        <Link href="/employee-dashboard/profile">
                            <div className="flex flex-col items-center gap-2">
                                <PlusCircle className="h-8 w-8 text-primary" />
                                <span className="font-semibold text-primary">New Maintenance Request</span>
                            </div>
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Building className="h-5 w-5"/> My Property</CardTitle>
                <CardDescription>Details about your current rental property and lease.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                        <p className="text-muted-foreground">Address</p>
                        <p className="font-medium">123 Maple St, Springfield</p>
                    </div>
                     <div>
                        <p className="text-muted-foreground">Lease End Date</p>
                        <p className="font-medium">August 31, 2025</p>
                    </div>
                     <div>
                        <p className="text-muted-foreground">Monthly Rent</p>
                        <p className="font-medium">$1,200.00</p>
                    </div>
                 </div>
                 <Button asChild variant="outline" className="mt-4">
                     <Link href="/employee-dashboard/leaves">View Full Lease Details</Link>
                 </Button>
            </CardContent>
        </Card>
    </div>
  );
}
