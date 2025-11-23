import { UserRole, MedicalSystem, PatientCase, GraphNode, GraphLink, Clinic } from './types';

export const MOCK_CASES: PatientCase[] = [
  { id: 'c1', patientId: 'p1', diagnosis: 'Type 2 Diabetes', system: MedicalSystem.ALLOPATHY, treatment: 'Metformin 500mg', outcome: 'Stable', date: '2023-10-01' },
  { id: 'c2', patientId: 'p1', diagnosis: 'Prameha (Diabetes)', system: MedicalSystem.AYURVEDA, treatment: 'Nisha Amalaki', outcome: 'Improving', date: '2023-11-15' },
  { id: 'c3', patientId: 'p2', diagnosis: 'Migraine', system: MedicalSystem.HOMEOPATHY, treatment: 'Belladonna 30C', outcome: 'Cured', date: '2023-12-05' },
  { id: 'c4', patientId: 'p3', diagnosis: 'Hypertension', system: MedicalSystem.ALLOPATHY, treatment: 'Amlodipine', outcome: 'Stable', date: '2024-01-20' },
  { id: 'c5', patientId: 'p3', diagnosis: 'Rakta Gata Vata', system: MedicalSystem.AYURVEDA, treatment: 'Sarpagandha Ghan Vati', outcome: 'Improving', date: '2024-02-10' },
];

export const MOCK_GRAPH_NODES: GraphNode[] = [
  { id: 'Diabetes', group: 1, label: 'Diabetes', radius: 20 },
  { id: 'Metformin', group: 2, label: 'Metformin', radius: 10 },
  { id: 'Nisha Amalaki', group: 2, label: 'Nisha Amalaki', radius: 10 },
  { id: 'Hypertension', group: 1, label: 'Hypertension', radius: 18 },
  { id: 'Amlodipine', group: 2, label: 'Amlodipine', radius: 10 },
  { id: 'Sarpagandha', group: 2, label: 'Sarpagandha', radius: 10 },
  { id: 'Allopathy', group: 3, label: 'Allopathy', radius: 25 },
  { id: 'Ayurveda', group: 3, label: 'Ayurveda', radius: 25 },
];

export const MOCK_GRAPH_LINKS: GraphLink[] = [
  { source: 'Allopathy', target: 'Metformin', value: 5 },
  { source: 'Ayurveda', target: 'Nisha Amalaki', value: 5 },
  { source: 'Diabetes', target: 'Metformin', value: 3 },
  { source: 'Diabetes', target: 'Nisha Amalaki', value: 3 },
  { source: 'Allopathy', target: 'Amlodipine', value: 5 },
  { source: 'Ayurveda', target: 'Sarpagandha', value: 5 },
  { source: 'Hypertension', target: 'Amlodipine', value: 3 },
  { source: 'Hypertension', target: 'Sarpagandha', value: 3 },
];

export const MOCK_CLINICS: Clinic[] = [
  {
    id: 'cl1',
    name: 'Sheathveda Ayurveda',
    doctorName: 'Dr. Prashant Baghel',
    specialty: 'Ayurveda & Panchakarma',
    location: 'Mancheswar, Bhubaneswar',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    successRate: 92,
    patientCount: 1240,
    aiInsight: 'High success rate in managing chronic arthritis using Panchakarma therapies.'
  },
  {
    id: 'cl2',
    name: 'German Homeo Clinic',
    doctorName: 'Dr. Ehteshamul Haque',
    specialty: 'Homeopathy',
    location: 'Patia, Bhubaneswar',
    image: 'https://images.unsplash.com/photo-1516574187841-693083f69802?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    successRate: 88,
    patientCount: 850,
    aiInsight: 'Effective protocols for seasonal allergies identified.'
  },
  {
    id: 'cl3',
    name: 'Devgun Mind & Body',
    doctorName: 'Dr. Pradeepti Devgun',
    specialty: 'Psychology & Ayurveda',
    location: 'Sahid Nagar, Bhubaneswar',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    successRate: 95,
    patientCount: 2100,
    aiInsight: 'Top-rated for stress & anxiety management combining CBT with herbal supplements.'
  },
  {
    id: 'cl4',
    name: 'Kalinga Integrated Health',
    doctorName: 'Dr. Sanjay Sharma',
    specialty: 'General Medicine & Integrative',
    location: 'Khandagiri, Bhubaneswar',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=600',
    rating: 4.2,
    successRate: 85,
    patientCount: 3500,
    aiInsight: 'Strong outcome data for digestive disorder treatments.'
  }
];