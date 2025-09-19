import { Controller, Post, UseGuards, Request, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard'
import { LoginDto } from './dto/login.dto'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req, @Body() _loginDto: LoginDto) {
    // The LocalAuthGuard adds the validated 'user' object to the request.
    // We pass this user object to the login service to generate a JWT.
    // The LoginDto is implicitly used by the ValidationPipe for input validation.
    return this.authService.login(req.user);
  }
}