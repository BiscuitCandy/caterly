export class VendorRequestDTO {
  name: string;
  city: string;
  
  contactName: string;
  contactNo: string;
  contactEmail: string;
  
  vendorType: string;
  cuisines: string;
  dailyCapacity: number;
  eventCapacity: number;
  hasFssai: boolean;
  hasDeliverySupport: boolean;
  notes: string;
}
