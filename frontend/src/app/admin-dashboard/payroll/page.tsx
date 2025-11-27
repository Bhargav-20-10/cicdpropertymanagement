
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockUsers } from '@/lib/data';
import { PlusCircle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function TenantsPage() {
  
  const tenants = mockUsers.filter(u => u.role === 'Student'); 

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return name.substring(0, 2);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
          <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
          <p className="text-muted-foreground">Manage all your current and past tenants.</p>
        </div>
         <div className="flex items-center gap-2">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search tenants..." className="pl-8" />
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Tenant
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tenants.map((tenant) => (
            <Card key={tenant.uid} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                    <Avatar className="w-20 h-20 mb-4">
                        <AvatarImage src={tenant.avatarUrl} alt={tenant.name} />
                        <AvatarFallback>{getInitials(tenant.name)}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold">{tenant.name}</h3>
                    <p className="text-sm text-muted-foreground truncate w-full">{tenant.department}</p>
                    <Badge variant="outline" className="mt-2">1 Property</Badge>
                    <Button asChild variant="outline" className="mt-4 w-full">
                        <Link href="#">View Profile</Link>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
