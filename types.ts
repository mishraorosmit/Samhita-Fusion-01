export enum UserRole {
  ADMIN = 'Admin',
  DOCTOR = 'Doctor',
  RESEARCHER = 'Researcher',
  PATIENT = 'Patient'
}

export enum MedicalSystem {
  ALLOPATHY = 'Allopathy',
  AYURVEDA = 'Ayurveda',
  HOMEOPATHY = 'Homeopathy',
  UNANI = 'Unani',
  SIDDHA = 'Siddha'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface PatientCase {
  id: string;
  patientId: string;
  diagnosis: string;
  system: MedicalSystem;
  treatment: string;
  outcome: 'Cured' | 'Improving' | 'Stable' | 'Deteriorating';
  date: string;
  whoCode?: string; // Standardized code
  standardizedTerm?: string; // Standardized term
}

export interface Clinic {
  id: string;
  name: string;
  doctorName: string;
  specialty: string;
  location: string;
  image: string;
  rating: number; // 0-5
  successRate: number; // percentage
  patientCount: number;
  aiInsight: string;
}

export interface GraphNode {
  id: string;
  group: number; // 1: Disease, 2: Remedy, 3: System
  label: string;
  radius?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}