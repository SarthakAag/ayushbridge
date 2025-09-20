
export type Diagnosis = {
  namasteCode: string;
  description: string;
  date: string;
  icd11?: string;
  equivalent?: string;
};

export type Patient = {
  name: string;
  healthId: string;
  age: number;
  gender: string;
  bloodGroup: string;
  address: string;
  photoUrl: string;
  diagnoses: Diagnosis[];
};

// Mock database
export const PATIENTS: Patient[] = [
  {
    name: "Ram Prakash Verma",
    healthId: "ABHI1234",
    age: 40,
    gender: "Male",
    bloodGroup: "A+ positive",
    address: "K.K. Nagar, Chennai, Tamil Nadu - 600078",
    photoUrl: "https://via.placeholder.com/96x96.png?text=Ram",
    diagnoses: [
      { namasteCode: "AYU-102", description: "Prameha (diabetes)", date: "3/4/2025", icd11: "5A11", equivalent: "Type 2 Diabetes" },
      { namasteCode: "AYU-103", description: "Arsha (hemorrhoids)", date: "1/10/2024", icd11: "DA8", equivalent: "Hemorrhoids" },
    ],
  },
  {
    name: "Sita Devi",
    healthId: "ABHI2345",
    age: 35,
    gender: "Female",
    bloodGroup: "B+ positive",
    address: "Anna Nagar, Chennai, Tamil Nadu - 600040",
    photoUrl: "https://via.placeholder.com/96x96.png?text=Sita",
    diagnoses: [
      { namasteCode: "AYU-104", description: "Amavata (rheumatoid arthritis)", date: "26/6/2024", icd11: "FA20", equivalent: "Rheumatoid Arthritis" },
      { namasteCode: "AYU-105", description: "Tamaka Shwasa (asthma)", date: "1/8/2023", icd11: "CA23", equivalent: "Asthma" },
    ],
  },
];
