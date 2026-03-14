import { Controller, Get, Post, Param, Body } from '@nestjs/common';

import { VendorService } from './vendor.service';

import { VendorRequestDTO } from './dto/vendorrequest.dto';

@Controller('vendor')
export class VendorController {
  constructor(private vendorService: VendorService) {}
  
  @Get() 
  async findAll() {
    return await.this.vendorService.findAll()
  }
  
  @Post('/handlerequest')
  async handleRequest(@Body() body: VendorRequestDTO) {
    const newRecord = await this.vendorService.handleRequest(body);
    return newRecord;
  }
}
