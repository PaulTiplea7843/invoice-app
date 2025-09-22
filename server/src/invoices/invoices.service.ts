import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: number) {
    return this.prisma.invoice.findMany({
      where: { userId },
      orderBy: { due_date: 'desc' },
    });
  }

  async findOne(id: number, userId: number) {
    const invoice = await this.prisma.invoice.findFirst({
      where: {
        id: id,
        userId: userId,
      },
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice with ID #${id} not found`);
    }

    return invoice;
  }
}
