export enum UserRole {
  ADMIN = 'ADMIN',
  FOCAL_PERSON = 'FOCAL_PERSON',
  TECHNICAL_REVIEWER = 'TECHNICAL_REVIEWER',
  INVENTORY_MANAGER = 'INVENTORY_MANAGER',
  EXECUTIVE = 'EXECUTIVE',
  PUBLIC = 'PUBLIC'
}

export enum DatasetStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  ISSUE_RAISED = 'ISSUE_RAISED',
  RESOLVED = 'RESOLVED',
  APPROVED = 'APPROVED',
  LOCKED = 'LOCKED'
}

export enum RunStatus {
  CREATED = 'CREATED',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  APPROVED = 'APPROVED',
  FROZEN = 'FROZEN',
  PUBLISHED = 'PUBLISHED',
  FAILED = 'FAILED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  districtId?: string;
}

export interface Department {
  id: string;
  name: string;
  focalPersonId: string;
}

export interface Geography {
  id: string;
  name: string;
  type: 'PROVINCE' | 'DISTRICT';
  parentId?: string;
}

export interface Pollutant {
  id: string;
  code: string;
  name: string;
  isGHG: boolean;
  gwp: number;
}

export interface ActivityData {
  id: string;
  requestId: string;
  districtId: string;
  taxonomyCode: string; // IPCC/EMEP
  pollutantId: string;
  value: number;
  unit: string;
  uncertaintyPercent: number;
  year: number;
}

export interface Dataset {
  id: string;
  departmentId: string;
  year: number;
  status: DatasetStatus;
  rawFileHash: string;
  s3Url: string;
  records: ActivityData[];
  createdAt: string;
}

export interface EmissionFactor {
  id: string;
  taxonomyCode: string;
  pollutantId: string;
  value: number;
  unit: string;
  uncertaintyPercent: number;
  version: string;
  status: 'DRAFT' | 'APPROVED' | 'ACTIVE' | 'DEPRECATED';
  citation: string;
}

export interface InventoryRun {
  id: string;
  reportingYear: number;
  status: RunStatus;
  configSnapshot: any;
  datasetIds: string[];
  efVersionIds: string[];
  results?: any;
  kca?: any;
  uncertainty?: any;
  frozenAt?: string;
  publishedAt?: string;
  createdAt: string;
}

export interface CalculationResult {
  districtId: string;
  pollutantId: string;
  category: string;
  emissions: number; // in tonnes
  co2e: number; // if GHG
  uncertainty: number;
}