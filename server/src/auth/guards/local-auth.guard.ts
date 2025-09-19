import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// This guard triggers the 'local' strategy defined in local.strategy.ts
@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {}