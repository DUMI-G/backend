import { PartialType } from '@nestjs/mapped-types';
import { EducationLevel } from '../entities/family.entity';

export class CreateFamilyDto {
  parentalStatus?: string;

  // Father
  fatherFirstName?: string;
  fatherSurname?: string;
  fatherNationalId?: string;
  fatherPhone?: string;
  fatherProfession?: string;
  fatherMonthlyIncome?: number;
  fatherTa?: string;
  fatherResidentialAddress?: string;
  fatherPostalAddress?: string;

  // Mother
  motherFirstName?: string;
  motherSurname?: string;
  motherNationalId?: string;
  motherPhone?: string;
  motherProfession?: string;
  motherMonthlyIncome?: number;
  motherTa?: string;
  motherResidentialAddress?: string;
  motherPostalAddress?: string;

  // Single parent
  parentFirstName?: string;
  parentSurname?: string;
  parentNationalId?: string;
  parentPhone?: string;
  parentMonthlyIncome?: number;
  studentRelationship?: string;
  parentTa?: string;
  parentResidentialAddress?: string;
  parentPostalAddress?: string;
  deceasedParentId?: string;

  // Guardian
  guardianFirstName?: string;
  guardianSurname?: string;
  guardianNationalId?: string;
  guardianPhone?: string;
  guardianMonthlyIncome?: number;
  relationshipToGuardian?: string;
  guardianTa?: string;
  guardianResidentialAddress?: string;
  guardianPostalAddress?: string;
  deceasedFatherId?: string;
  deceasedMotherId?: string;

  // Siblings
  numberOfSiblings?: number;
  numberStillInSchool?: number;
  siblingsInPrimary?: number;
  siblingsInSecondary?: number;
  siblingsInTertiary?: number;

  // Other family details
  dateOfBirth?: Date;
  email?: string;
  traditionalAuthority?: string;
  residenceAddress?: string;
  postalAddress?: string;
  levelOfEducation?: EducationLevel;
  profession?: string;

  // Document URLs
  deathCertificateUrl?: string;
  nationalIdUrl?: string;
  consentFormUrl?: string;
}

export class UpdateFamilyDto extends PartialType(CreateFamilyDto) {}

export class UploadFamilyDocumentsDto {
  deathCertificate?: any;
  nationalId?: any;
  consentForm?: any;
}
