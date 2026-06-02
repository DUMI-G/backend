import { IsString, Length, IsOptional } from 'class-validator';

export class SendOtpDto {
  @IsString()
  phoneNumber: string; // Accepts any format — normalised to Meta digits in OtpService

  @IsOptional()
  @IsString()
  purpose?: string; // e.g. 'phone_verification', 'application_submission'
}

export class VerifyOtpDto {
  @IsString()
  phoneNumber: string;

  @IsString()
  @Length(6, 6, { message: 'OTP must be 6 digits' })
  code: string;

  @IsOptional()
  @IsString()
  purpose?: string;
}

export class OtpResponseDto {
  success: boolean;
  message: string;
  expiresIn?: number; // seconds until OTP expires
  verified?: boolean;
}
