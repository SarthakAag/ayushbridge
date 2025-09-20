export interface Disease {
  id: string;
  name: string;
  namasteCode: string;
  icd11Code: string;
  category: string;
  description: string;
  symptoms: string[];
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  prevalence: string;
}

export const diseases: Disease[] = [
  {
    id: '1',
    name: 'Hypertension',
    namasteCode: 'NAMASTE-CVD-001',
    icd11Code: 'BA00',
    category: 'Cardiovascular',
    description: 'High blood pressure condition affecting arteries',
    symptoms: ['Headache', 'Shortness of breath', 'Nosebleeds', 'Dizziness'],
    severity: 'Medium',
    prevalence: '28.1% of adults'
  },
  {
    id: '2',
    name: 'Type 2 Diabetes Mellitus',
    namasteCode: 'NAMASTE-END-002',
    icd11Code: '5A11',
    category: 'Endocrine',
    description: 'Metabolic disorder characterized by high blood sugar',
    symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'],
    severity: 'High',
    prevalence: '11.4% of adults'
  },
  {
    id: '3',
    name: 'Tuberculosis',
    namasteCode: 'NAMASTE-INF-003',
    icd11Code: '1B10',
    category: 'Infectious',
    description: 'Bacterial infection primarily affecting lungs',
    symptoms: ['Persistent cough', 'Chest pain', 'Weight loss', 'Night sweats'],
    severity: 'High',
    prevalence: '2.64 million cases'
  },
  {
    id: '4',
    name: 'Acute Respiratory Infection',
    namasteCode: 'NAMASTE-RES-004',
    icd11Code: 'CA40',
    category: 'Respiratory',
    description: 'Infection of the respiratory tract',
    symptoms: ['Cough', 'Fever', 'Sore throat', 'Runny nose'],
    severity: 'Low',
    prevalence: '15-20% annually'
  },
  {
    id: '5',
    name: 'Malaria',
    namasteCode: 'NAMASTE-PAR-005',
    icd11Code: '1F40',
    category: 'Parasitic',
    description: 'Mosquito-borne infectious disease',
    symptoms: ['Fever', 'Chills', 'Headache', 'Nausea', 'Vomiting'],
    severity: 'High',
    prevalence: '0.85% of population'
  },
  {
    id: '6',
    name: 'Anxiety Disorders',
    namasteCode: 'NAMASTE-MEN-006',
    icd11Code: '6B00',
    category: 'Mental Health',
    description: 'Group of mental disorders characterized by anxiety',
    symptoms: ['Excessive worry', 'Restlessness', 'Fatigue', 'Difficulty concentrating'],
    severity: 'Medium',
    prevalence: '3.6% of population'
  }
];