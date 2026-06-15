import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { RegisterDto, VerifyOtpDto, LoginDto, SetPinDto } from './dto/auth.dto';
import { JwtAuthGuard } from './guards/auth.guard';
import { Public } from '../common/decorators/public.decorator';  // Create later

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register with mobile number' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('verify-otp')
  @ApiOperation({ summary: 'Verify OTP' })
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.authService.verifyOtp(dto);
  }

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Login with OTP' })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('set-pin')
  @ApiOperation({ summary: 'Set transaction PIN' })
  @ApiResponse({ status: 201, description: 'PIN set' })
  async setPin(@Request() req: any, @Body() dto: SetPinDto) {
    return this.authService.setPin(req.user.sub, dto);
  }
}

