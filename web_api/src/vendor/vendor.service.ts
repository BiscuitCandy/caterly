import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { VendorRequestDTO } from './dto/vendorrequest.dto';

@Injectable()
export class VendorService {
  constructor(private prisma: PrismaService) {}
  
  async findAll() {
    return await this.prisma.vendorRequest.findMany();
  }

  async addNewRequest(data: VendorRequestDTO) {
    const newRequest = await this.prisma.vendorRequest.create({
      data: {
        name: data.name,
        city: data.city,

        contactName: data.contactName,
        contactNo: data.contactNo,
        contactEmail: data.contactEmail,

        vendorType: data.vendorType,
        cuisines: data.cuisines,
        dailyCapacity: data.dailyCapacity,
        eventCapacity: data.eventCapacity,
        hasFssai: data.hasFssai,
        hasDeliverySupport: data.hasDeliverySupport,
        notes: data.notes,
      },
    });

    return newRequest;
  }

  async checkExistingRequests(email: string, phoneNo: string): Promise<boolean> {
    const existingRecords = await this.prisma.vendorRequest.findFirst({
      where: {
        OR: [
          { contactEmail: email },
          { contactNo: phoneNo },
        ],
      },
      select: {
        name: true,
        city: true,
      },
    });

    return !!existingRecords;
  }

  async handleRequest(data: VendorRequestDTO) {
    const exists = await this.checkExistingRequests(
      data.contactEmail,
      data.contactNo,
    );

    if (exists) {
      console.log("Vendor request already exists");
      throw new BadRequestException('Vendor request already exists');
    }

    return await this.addNewRequest(data);
  }
}
