import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Request,
    UseGuards,
  } from '@nestjs/common';
  import { InvoicesService } from './invoices.service';
  import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
  
  @UseGuards(JwtAuthGuard) // Protects all routes in this controller
  @Controller('invoices')
  export class InvoicesController {
    constructor(private readonly invoicesService: InvoicesService) {}
  
    @Get()
    findAll(@Request() req) {
      // The user ID is extracted from the JWT payload attached by the guard
      const userId = req.user.id;
      return this.invoicesService.findAll(userId);
    }
  
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
      const userId = req.user.id;
      return this.invoicesService.findOne(id, userId);
    }
  }