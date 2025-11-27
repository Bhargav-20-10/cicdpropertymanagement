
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockMaintenance } from '@/lib/data';
import { MaintenanceRequest, MaintenanceStatus } from '@/types';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';


const statusStyles: { [key in MaintenanceStatus]: string } = {
  Pending: 'bg-yellow-500/10 text-yellow-500',
  'In Progress': 'bg-blue-500/10 text-blue-500',
  Completed: 'bg-green-500/10 text-green-500',
};


export default function MaintenancePage() {
    
  const { user } = useAuth();
  
  if (!user) return null;

  const myRequests = mockMaintenance.filter(m => m.tenantId === user.uid);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
        <p className="text-muted-foreground">Submit and track maintenance requests for your property.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>New Maintenance Request</CardTitle>
          <CardDescription>Have an issue? Let us know, and we'll take care of it.</CardDescription>
        </CardHeader>
        <CardContent>
           <form className="space-y-4">
               <div className="space-y-2">
                  <Label htmlFor="issue-description">Describe the issue</Label>
                  <Textarea id="issue-description" placeholder="e.g., The kitchen sink is leaking under the cabinet." rows={4} />
              </div>
               <div className="space-y-2">
                  <Label htmlFor="permission">Permission to Enter</Label>
                  <Input id="permission" placeholder="e.g., 'Anytime during work hours' or 'Call me first'" />
              </div>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4"/>
                Submit Request
              </Button>
           </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Request History</CardTitle>
          <CardDescription>A log of all your past and present maintenance requests.</CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Issue</TableHead>
                        <TableHead>Date Submitted</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {myRequests.map((request: MaintenanceRequest) => (
                        <TableRow key={request.id}>
                            <TableCell className="font-medium max-w-sm truncate">{request.issue}</TableCell>
                            <TableCell>{request.submittedDate}</TableCell>
                            <TableCell>
                                <Badge className={statusStyles[request.status]}>{request.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                    {myRequests.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={3} className="h-24 text-center">
                                You have not submitted any requests yet.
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
