
export type UserRole = 'Admin' | 'Student'; // Admin is Property Manager, Student is Tenant

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  department: string; // Now represents 'Lease Info' or similar
  gpa: number; // Not directly applicable, can be repurposed or removed
  joinedDate: string; // Can represent lease start date
  avatarUrl?: string;
}

export type PropertyStatus = 'Occupied' | 'Vacant' | 'Under Maintenance';

export interface Property {
    id: string;
    address: string;
    rent: number;
    bedrooms: number;
    bathrooms: number;
    status: PropertyStatus;
    imageUrl?: string;
}

export type PaymentStatus = 'Paid' | 'Due' | 'Late';

export interface Payment {
    id: string;
    tenantId: string;
    tenantName: string;
    propertyId: string;
    propertyAddress: string;
    amount: number;
    dueDate: string;
    status: PaymentStatus;
}

export type MaintenanceStatus = 'Pending' | 'In Progress' | 'Completed';

export interface MaintenanceRequest {
    id: string;
    tenantId: string;
    tenantName: string;
    propertyId: string;
    propertyAddress: string;
    issue: string;
    submittedDate: string;
    status: MaintenanceStatus;
}


// These are no longer used but kept for reference or potential future use
export type SubmissionStatus = 'Submitted' | 'Under Review' | 'Revisions Required' | 'Accepted' | 'Rejected' | 'Published';

export interface Submission {
    id: string;
    title: string;
    author: string;
    abstract: string;
    submittedDate: string;
    status: SubmissionStatus;
    journal: string;
    fileUrl?: string;
}
