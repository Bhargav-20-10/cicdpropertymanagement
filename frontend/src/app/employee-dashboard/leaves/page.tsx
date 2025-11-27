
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
import { Download, FileText } from 'lucide-react';

export default function MyLeasePage() {
    const { user } = useAuth();
    
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Lease Agreement</h1>
        <p className="text-muted-foreground">Your official rental contract and documents.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lease Details</CardTitle>
          <CardDescription>
              Below are the key terms of your lease for 123 Maple St, Springfield.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1">
                    <p className="text-muted-foreground">Lease Start Date</p>
                    <p className="font-medium">September 1, 2023</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-muted-foreground">Lease End Date</p>
                    <p className="font-medium">August 31, 2025</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-muted-foreground">Monthly Rent</p>
                    <p className="font-medium">$1,200.00</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-muted-foreground">Security Deposit</p>
                    <p className="font-medium">$1,200.00 (Paid)</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-muted-foreground">Occupants</p>
                    <p className="font-medium">{user?.name}</p>
                </div>
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
          <CardDescription>
              Download your signed lease agreement and other relevant documents.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-primary" />
                    <div>
                        <p className="font-medium">Lease_Agreement_123_Maple_St.pdf</p>
                        <p className="text-sm text-muted-foreground">Signed on August 20, 2023</p>
                    </div>
                </div>
                <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4"/>
                    Download
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
