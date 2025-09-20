import React from 'react';
import { User, Download, Calendar, FileText } from 'lucide-react';
import Header from '../components/Header';

interface Diagnosis {
  namasteCode: string;
  icd11Code: string;
  description: string;
  date: string;
  status: 'Active' | 'Under Treatment' | 'Recovered';
}

interface Appointment {
  date: string;
  doctor: string;
  location: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

function PatientDashboard() {
  // sample data
  const diagnoses: Diagnosis[] = [
    {
      namasteCode: 'AYU-105',
      icd11Code: 'BA00',
      description: 'Hypertension - Elevated blood pressure in cardiovascular system',
      date: '2024-01-15',
      status: 'Active'
    },
    {
      namasteCode: 'AYU-108',
      icd11Code: '5A11',
      description: 'Type 2 Diabetes Mellitus - Metabolic disorder affecting glucose regulation',
      date: '2024-01-10',
      status: 'Under Treatment'
    }
  ];

  const appointments: Appointment[] = [
    {
      date: '2024-02-10',
      doctor: 'Dr. Adams',
      location: 'Chennai General Hospital',
      status: 'Upcoming'
    },
    {
      date: '2024-01-20',
      doctor: 'Dr. Wilson',
      location: 'Health Clinic',
      status: 'Completed'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-5 flex items-center space-x-4">
            <User className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-sm text-gray-500">Active Diagnoses</p>
              <p className="text-2xl font-semibold text-gray-900">{diagnoses.filter(d => d.status === 'Active').length}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 flex items-center space-x-4">
            <Calendar className="w-8 h-8 text-green-500" />
            <div>
              <p className="text-sm text-gray-500">Upcoming Appointments</p>
              <p className="text-2xl font-semibold text-gray-900">{appointments.filter(a => a.status === 'Upcoming').length}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 flex items-center space-x-4">
            <FileText className="w-8 h-8 text-purple-500" />
            <div>
              <p className="text-sm text-gray-500">Reports Available</p>
              <p className="text-2xl font-semibold text-gray-900">3</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-5 flex items-center space-x-4">
            <Download className="w-8 h-8 text-orange-500" />
            <div>
              <p className="text-sm text-gray-500">Last Visit</p>
              <p className="text-2xl font-semibold text-gray-900">15 Jan 2024</p>
            </div>
          </div>
        </div>

        {/* Recent Diagnoses */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Diagnoses</h2>
          <div className="space-y-4">
            {diagnoses.map((d, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-5 flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-500">Namaste / ICD-11:</p>
                  <p className="text-gray-700">{d.namasteCode} / {d.icd11Code}</p>
                  <p className="mt-2 text-gray-900">{d.description}</p>
                  <p className="mt-1 text-sm text-gray-400">Date: {d.date}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    d.status === 'Active' ? 'bg-red-100 text-red-800' :
                    d.status === 'Under Treatment' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {d.status}
                  </span>
                  <button className="flex items-center text-blue-600 hover:text-blue-800 text-sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Appointments */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Appointments</h2>
          <div className="space-y-3">
            {appointments.map((a, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
                <div>
                  <p className="text-gray-700 font-medium">{a.date}</p>
                  <p className="text-sm text-gray-500">{a.doctor} • {a.location}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  a.status === 'Upcoming' ? 'bg-green-100 text-green-800' :
                  a.status === 'Completed' ? 'bg-gray-100 text-gray-500' :
                  'bg-red-100 text-red-800'
                }`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Consent Controls */}
        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Permissions & Consent</h2>
          <div className="space-y-4">
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700">Allow clinicians to view my full record</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700">Allow sharing diagnosis history</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="text-gray-700">Emergency access to my health data</span>
            </label>
          </div>
        </section>

      </div>
    </div>
  );
}

export default PatientDashboard;
