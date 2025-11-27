
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Eye, FilePenLine, PlusCircle, Search, Trash2 } from 'lucide-react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockProperties } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Property, PropertyStatus } from '@/types';
import Image from 'next/image';

const statusStyles: { [key in PropertyStatus]: string } = {
  Occupied: 'bg-green-500/10 text-green-500',
  Vacant: 'bg-blue-500/10 text-blue-500',
  'Under Maintenance': 'bg-orange-500/10 text-orange-500',
};


export default function PropertiesPage() {

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">Manage all your rental properties.</p>
        </div>
        <Button asChild>
          <Link href="#">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Property
          </Link>
        </Button>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>All Properties</CardTitle>
          <CardDescription>
            A list of all properties in your portfolio.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by address..." className="pl-8" />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Rent</TableHead>
                <TableHead>Beds/Baths</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProperties.map((property: Property) => (
                <TableRow key={property.id}>
                  <TableCell>
                    <Image
                      src={property.imageUrl || 'https://picsum.photos/seed/default/80/60'}
                      alt={property.address}
                      width={80}
                      height={60}
                      className="rounded-md object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{property.address}</TableCell>
                  <TableCell>${property.rent.toLocaleString()}</TableCell>
                  <TableCell>{property.bedrooms}bd / {property.bathrooms}ba</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[property.status]}>{property.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="mr-2">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="mr-2">
                      <FilePenLine className="h-4 w-4" />
                    </Button>
                     <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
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
