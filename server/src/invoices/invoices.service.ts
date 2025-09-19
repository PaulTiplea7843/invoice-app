import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  // Fetches all invoices belonging to a specific user
  findAll(userId: number) {
    return this.prisma.invoice.findMany({
      where: { userId },
      orderBy: { due_date: 'desc' },
    });
  }

  // Fetches a single invoice by its ID, ensuring it belongs to the requesting user
  async findOne(id: number, userId: number) {
    const invoice = await this.prisma.invoice.findFirst({
      where: {
        id: id,
        userId: userId,
      },
    });

    if (!invoice) {
      // Throw an exception if the invoice doesn't exist or doesn't belong to the user
      throw new NotFoundException(`Invoice with ID #${id} not found`);
    }

    return invoice;
  }
}