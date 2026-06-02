import { IsOptional } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { MaritalStatus, Gender, Disability } from '../entities/personal_details.entity';

export enum PaymentMethod {
  AIRTEL_MONEY = 'airtel',
  TNM_MPAMBA = 'tnm',
  NATIONAL_BANK = 'national',
  STANDARD_BANK = 'standard',
}

export class CreatePersonalDetailDto {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalIdNumber: string;
  homeDistrict: string;
  traditionalAuthority: string;
  physicalAddress: string;
  dateOfBirth: Date;
  registrationNumber: string;
  disability?: Disability;
  studentIdPdfUrl?: string;
  studentIdFilename?: string;
  nationalIdPdfUrl?: string;
  nationalIdFilename?: string;
  maritalStatus: MaritalStatus;
  gender: Gender;
  paymentBranch?: string;
  paymentMethod?: PaymentMethod;
  paymentPhoneNumber?: string;
  bankName?: string;
  bankAccount?: string;
  accountName?: string;
}

export class UpdatePersonalDetailDto extends PartialType(CreatePersonalDetailDto) {}

export class UploadPersonalDocumentsDto {
  @IsOptional()
  studentId?: any;

  @IsOptional()
  nationalId?: any;
}

export class UpdatePaymentDetailsDto {
  paymentBranch?: string;
  paymentMethod?: PaymentMethod;
  paymentPhoneNumber?: string;
  bankName?: string;
  bankAccount?: string;
  accountName?: string;
}
