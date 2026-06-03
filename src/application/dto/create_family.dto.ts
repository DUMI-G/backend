import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsIn,
  IsEnum,
  Min,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PartialType } from '@nestjs/mapped-types';
import { EducationLevel } from '../entities/family.entity';

/**
 * Malawi phone numbers in international format: +265[89]XXXXXXXX
 * Matches frontend: /^\+265[89]\d{8}$/
 */
const MALAWI_PHONE_REGEX = /^\+265[89]\d{8}$/;
const MALAWI_PHONE_MESSAGE = 'Enter a valid Malawi number (e.g. +265991234567).';

/**
 * National ID: exactly 8 uppercase alphanumeric characters.
 * Matches frontend: /^[A-Z0-9]{8}$/
 */
const NATIONAL_ID_REGEX = /^[A-Z0-9]{8}$/;
const NATIONAL_ID_MESSAGE = 'Enter exactly 8 uppercase letters or numbers.';

/**
 * Valid parental status values (mirrors frontend options).
 */
type ParentalStatus = 'both' | 'one' | 'none';

export class CreateFamilyDto {
  @IsNotEmpty({ message: 'Household parental status is required.' })
  @IsIn(['both', 'one', 'none'], {
    message: "Parental status must be 'both', 'one', or 'none'.",
  })
  parentalStatus: ParentalStatus;

  // ── Father — required when parentalStatus === 'both' ─────────────────────

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's first name is required." })
  @IsString()
  @MaxLength(15)
  fatherFirstName?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's surname is required." })
  @IsString()
  @MaxLength(15)
  fatherSurname?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's National ID is required." })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  fatherNationalId?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's phone number is required." })
  @Matches(MALAWI_PHONE_REGEX, { message: MALAWI_PHONE_MESSAGE })
  fatherPhone?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's profession is required." })
  @IsString()
  @MaxLength(15)
  fatherProfession?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's monthly income is required." })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  fatherMonthlyIncome?: number;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's Traditional Authority is required." })
  @IsString()
  @MaxLength(20)
  fatherTa?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's residential address is required." })
  @IsString()
  fatherResidentialAddress?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Father's postal address is required." })
  @IsString()
  fatherPostalAddress?: string;

  // ── Mother — required when parentalStatus === 'both' ─────────────────────

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's first name is required." })
  @IsString()
  @MaxLength(15)
  motherFirstName?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's surname is required." })
  @IsString()
  @MaxLength(15)
  motherSurname?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's National ID is required." })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  motherNationalId?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's phone number is required." })
  @Matches(MALAWI_PHONE_REGEX, { message: MALAWI_PHONE_MESSAGE })
  motherPhone?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's profession is required." })
  @IsString()
  @MaxLength(15)
  motherProfession?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's monthly income is required." })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  motherMonthlyIncome?: number;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's Traditional Authority is required." })
  @IsString()
  @MaxLength(20)
  motherTa?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's residential address is required." })
  @IsString()
  motherResidentialAddress?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'both')
  @IsNotEmpty({ message: "Mother's postal address is required." })
  @IsString()
  motherPostalAddress?: string;

  // ── Single parent — required when parentalStatus === 'one' ───────────────

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's first name is required." })
  @IsString()
  @MaxLength(15)
  parentFirstName?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's surname is required." })
  @IsString()
  @MaxLength(15)
  parentSurname?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's National ID is required." })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  parentNationalId?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's phone number is required." })
  @Matches(MALAWI_PHONE_REGEX, { message: MALAWI_PHONE_MESSAGE })
  parentPhone?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's monthly income is required." })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  parentMonthlyIncome?: number;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: 'Relationship to living parent is required.' })
  @IsIn(['son', 'daughter'], {
    message: "Relationship must be 'son' (Father) or 'daughter' (Mother).",
  })
  studentRelationship?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's Traditional Authority is required." })
  @IsString()
  @MaxLength(15)
  parentTa?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's residential address is required." })
  @IsString()
  parentResidentialAddress?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: "Living parent's postal address is required." })
  @IsString()
  parentPostalAddress?: string;

  /** National ID of the deceased parent — required when parentalStatus === 'one' */
  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'one')
  @IsNotEmpty({ message: 'Deceased parent National ID is required.' })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  deceasedParentId?: string;

  // ── Guardian — required when parentalStatus === 'none' ───────────────────

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's first name is required." })
  @IsString()
  @MaxLength(20)
  guardianFirstName?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's surname is required." })
  @IsString()
  @MaxLength(20)
  guardianSurname?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's National ID is required." })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  guardianNationalId?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's phone number is required." })
  @Matches(MALAWI_PHONE_REGEX, { message: MALAWI_PHONE_MESSAGE })
  guardianPhone?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's monthly income is required." })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  guardianMonthlyIncome?: number;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: 'Relationship to guardian is required.' })
  @IsString()
  @MaxLength(10)
  relationshipToGuardian?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's Traditional Authority is required." })
  @IsString()
  @MaxLength(20)
  guardianTa?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's residential address is required." })
  @IsString()
  guardianResidentialAddress?: string;

  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: "Guardian's postal address is required." })
  @IsString()
  guardianPostalAddress?: string;

  /** Deceased father National ID — required when parentalStatus === 'none' */
  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: 'Deceased father National ID is required.' })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  deceasedFatherId?: string;

  /** Deceased mother National ID — required when parentalStatus === 'none' */
  @ValidateIf((o: CreateFamilyDto) => o.parentalStatus === 'none')
  @IsNotEmpty({ message: 'Deceased mother National ID is required.' })
  @Matches(NATIONAL_ID_REGEX, { message: NATIONAL_ID_MESSAGE })
  deceasedMotherId?: string;

  // ── Siblings ──────────────────────────────────────────────────────────────

  @IsNotEmpty({ message: 'Number of siblings is required.' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  numberOfSiblings: number;

  /**
   * Required when numberOfSiblings > 0 (mirrors frontend rule).
   * The frontend defaults this to "0" when siblings are entered.
   */
  @IsNotEmpty({ message: 'Number of siblings still in school is required.' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  numberStillInSchool: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  siblingsInPrimary?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  siblingsInSecondary?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  siblingsInTertiary?: number;

  // ── Other optional family fields ──────────────────────────────────────────

  @IsOptional()
  dateOfBirth?: Date;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  traditionalAuthority?: string;

  @IsOptional()
  @IsString()
  residenceAddress?: string;

  @IsOptional()
  @IsString()
  postalAddress?: string;

  @IsOptional()
  @IsEnum(EducationLevel)
  levelOfEducation?: EducationLevel;

  @IsOptional()
  @IsString()
  profession?: string;

  // Document URLs are set internally after upload
  @IsOptional()
  @IsString()
  deathCertificateUrl?: string;

  @IsOptional()
  @IsString()
  nationalIdUrl?: string;

  @IsOptional()
  @IsString()
  consentFormUrl?: string;
}

export class UpdateFamilyDto extends PartialType(CreateFamilyDto) {}

export class UploadFamilyDocumentsDto {
  @IsOptional()
  deathCertificate?: any;

  @IsOptional()
  nationalId?: any;

  @IsOptional()
  consentForm?: any;
}
