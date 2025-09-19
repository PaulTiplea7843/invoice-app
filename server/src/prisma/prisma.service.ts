import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  // This ensures a connection is made to the DB when the app starts
  async onModuleInit() {
    await this.$connect();
  }
}