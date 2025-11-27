
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Building, Users, Wallet, Wrench } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, BarChart as RechartsBarChart } from 'recharts';
import { useEffect, useState } from 'react';
import { mockProperties, mockTenants, mockPayments, mockMaintenance } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MaintenanceRequest, MaintenanceStatus } from '@/types';

const chartConfig = {
  rent: {
    label: 'Rent Collected',
    color: 'hsl(var(--primary))',
  },
};

const statusStyles: { [key in MaintenanceStatus]: string } = {
  Pending: 'bg-yellow-500/10 text-yellow-500',
  'In Progress': 'bg-blue-500/10 text-blue-500',
  Completed: 'bg-green-500/10 text-green-500',
};

export default function AdminDashboardPage() {
  const [chartData, setChartData] = useState<Array<{ month: string; rent: number }>>([]);
  
  useEffect(() => {
    // Generate chart data on the client side to avoid hydration errors
    const data = [
      { month: 'Jan', rent: 4800 },
      { month: 'Feb', rent: 5200 },
      { month: 'Mar', rent: 5200 },
      { month: 'Apr', rent: 6000 },
      { month: 'May', rent: 5500 },
      { month: 'Jun', rent: 7200 },
    ];
    setChartData(data);
  }, []);

  const recentMaintenance = mockMaintenance.slice(0, 5);
  const totalProperties = mockProperties.length;
  const totalTenants = mockTenants.length;
  const outstandingRent = mockPayments.filter(p => p.status === 'Due' || p.status === 'Late').reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProperties}</div>
            <p className="text-xs text-muted-foreground">{mockProperties.filter(p => p.status === 'Occupied').length} occupied</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTenants}</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Rent</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${outstandingRent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From {mockPayments.filter(p => p.status !== 'Paid').length} tenants</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMaintenance.filter(m => m.status === 'Pending').length}</div>
            <p className="text-xs text-muted-foreground">Awaiting action</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Income Overview</CardTitle>
            <CardDescription>Rent collection over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <RechartsBarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} stroke="hsl(var(--border) / 0.5)" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                 <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="line" />}
                />
                <Bar
                  dataKey="rent"
                  fill="var(--color-rent)"
                  radius={4}
                />
              </RechartsBarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Maintenance Requests</CardTitle>
            <CardDescription>The latest issues reported by tenants.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Issue</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentMaintenance.map((req: MaintenanceRequest) => (
                        <TableRow key={req.id}>
                            <TableCell>
                                <p className="font-medium line-clamp-1">{req.issue}</p>
                                <p className="text-sm text-muted-foreground">{req.propertyAddress}</p>
                            </TableCell>
                            <TableCell>
                                <Badge className={statusStyles[req.status]}>{req.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             <Button asChild variant="outline">
              <Link href="/admin-dashboard/leaves">View All Requests</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
