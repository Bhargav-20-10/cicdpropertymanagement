
import { User, Property, Payment, MaintenanceRequest } from "@/types";
import { PlaceHolderImages } from "./placeholder-images";

const avatar1 = PlaceHolderImages.find(img => img.id === 'avatar-1')?.imageUrl;
const avatar2 = PlaceHolderImages.find(img => img.id === 'avatar-2')?.imageUrl;
const avatar3 = PlaceHolderImages.find(img => img.id === 'avatar-3')?.imageUrl;
const avatar4 = PlaceHolderImages.find(img => img.id === 'avatar-4')?.imageUrl;

// mockUsers now represents Property Managers (Admin) and Tenants (Student)
export const mockUsers: User[] = [
  {
    uid: 'admin001',
    name: 'Sarah Mills',
    email: 'admin@example.com',
    role: 'Admin',
    department: 'Property Manager',
    gpa: 0, 
    joinedDate: '2018-08-15',
    avatarUrl: avatar1,
  },
  {
    uid: 'student001',
    name: 'John Davis',
    email: 'tenant1@example.com',
    role: 'Student', 
    department: 'Lease active until 2025-08-31',
    gpa: 0,
    joinedDate: '2023-09-01',
    avatarUrl: avatar2,
  },
  {
    uid: 'student002',
    name: 'Emily Clark',
    email: 'tenant2@example.com',
    role: 'Student',
    department: 'Lease active until 2025-06-30',
    gpa: 0,
    joinedDate: '2022-07-01',
    avatarUrl: avatar3,
  },
  {
    uid: 'student003',
    name: 'Michael Brown',
    email: 'tenant3@example.com',
    role: 'Student',
    department: 'Lease active until 2024-12-31',
    gpa: 0,
    joinedDate: '2024-01-01',
    avatarUrl: avatar4,
  },
];


export const mockProperties: Property[] = [
    {
        id: 'prop001',
        address: '123 Maple St, Springfield',
        rent: 1200,
        bedrooms: 2,
        bathrooms: 1,
        status: 'Occupied',
        imageUrl: 'https://picsum.photos/seed/prop1/600/400'
    },
    {
        id: 'prop002',
        address: '456 Oak Ave, Shelbyville',
        rent: 1800,
        bedrooms: 3,
        bathrooms: 2,
        status: 'Vacant',
        imageUrl: 'https://picsum.photos/seed/prop2/600/400'
    },
    {
        id: 'prop003',
        address: '789 Pine Ln, Capital City',
        rent: 950,
        bedrooms: 1,
        bathrooms: 1,
        status: 'Occupied',
        imageUrl: 'https://picsum.photos/seed/prop3/600/400'
    },
    {
        id: 'prop004',
        address: '101 Elm Ct, Ogdenville',
        rent: 2500,
        bedrooms: 4,
        bathrooms: 3,
        status: 'Under Maintenance',
        imageUrl: 'https://picsum.photos/seed/prop4/600/400'
    }
];

export const mockPayments: Payment[] = [
    {
        id: 'pay001',
        tenantId: 'student001',
        tenantName: 'John Davis',
        propertyId: 'prop001',
        propertyAddress: '123 Maple St',
        amount: 1200,
        dueDate: '2024-08-01',
        status: 'Paid',
    },
    {
        id: 'pay002',
        tenantId: 'student003',
        tenantName: 'Michael Brown',
        propertyId: 'prop003',
        propertyAddress: '789 Pine Ln',
        amount: 950,
        dueDate: '2024-08-01',
        status: 'Due',
    },
    {
        id: 'pay003',
        tenantId: 'student002',
        tenantName: 'Emily Clark',
        propertyId: 'prop002', // Assuming she was in prop 2 before it became vacant
        propertyAddress: '456 Oak Ave',
        amount: 1800,
        dueDate: '2024-07-01',
        status: 'Late',
    }
];

export const mockMaintenance: MaintenanceRequest[] = [
    {
        id: 'maint001',
        tenantId: 'student001',
        tenantName: 'John Davis',
        propertyId: 'prop001',
        propertyAddress: '123 Maple St',
        issue: 'Leaky faucet in kitchen',
        submittedDate: '2024-07-28',
        status: 'Pending',
    },
    {
        id: 'maint002',
        tenantId: 'student003',
        tenantName: 'Michael Brown',
        propertyId: 'prop003',
        propertyAddress: '789 Pine Ln',
        issue: 'Broken thermostat',
        submittedDate: '2024-07-25',
        status: 'In Progress',
    },
    {
        id: 'maint003',
        tenantId: 'student001',
        tenantName: 'John Davis',
        propertyId: 'prop001',
        propertyAddress: '123 Maple St',
        issue: 'Front door lock is sticking.',
        submittedDate: '2024-06-15',
        status: 'Completed',
    }
];


// Keep old exports for compatibility if needed, but they are empty
export const mockSubmissions: any[] = [];
export const mockArticles: any[] = [];
export const mockTenants: any[] = mockUsers.filter(u => u.role === 'Student');
