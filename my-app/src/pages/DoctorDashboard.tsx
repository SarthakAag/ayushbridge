import React, { useState } from 'react';
import { Search, User } from 'lucide-react';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

function DoctorDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();

  // Mock doctor and hospital data
  const doctorData = {
    name: 'Dr. Arun Mohan',
    qualification: 'MBBS, MD Ayurveda',
    specialization: 'Panchakarma Therapy, Rasayana Chikitsa',
    age: 45,
    address: 'J.K. Nagar, Chennai, Tamil Nadu 600078',
    hospital: 'SRM Ayurveda Hospital'
  };

  // Mock patient data for diagnosis
  const diagnosisData = [
    {
      sNo: 1,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    },
    {
      sNo: 2,
      diseaseList: 'Sandhivata',
      namasteCode: 'AYU-310',
      icdCode: 'ICD-11 FB25',
      totalCases: '1,800 cases'
    },
    {
      sNo: 3,
      diseaseList: 'Prameha',
      namasteCode: 'AYU-215',
      icdCode: 'ICD-11 5A10',
      totalCases: '3,200 cases'
    },
    {
      sNo: 4,
      diseaseList: 'Asthma',
      namasteCode: 'AYU-120',
      icdCode: 'ICD-11 CA23',
      totalCases: '2,500 cases'
    },
    {
      sNo: 5,
      diseaseList: 'Arthritis',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA25',
      totalCases: '1,900 cases'
    }
  ];

  // Filter diagnosis data based on search term
  const filteredDiagnosis = diagnosisData.filter(item =>
    item.diseaseList.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.namasteCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.icdCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hospital Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">Hospital : {doctorData.hospital}</h2>
          </div>
        </div>

        {/* Doctor Details Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">Doctor Details :</h2>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start">
              <div className="grid grid-cols-2 gap-x-12 gap-y-4 flex-1">
                <div>
                  <span className="text-gray-600 font-medium">Name:</span>
                  <span className="ml-2 text-gray-900">{doctorData.name}</span>
                </div>
                <div>
                  <span className="text-gray-600 font-medium">Qualification:</span>
                  <span className="ml-2 text-gray-900">{doctorData.qualification}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-600 font-medium">Specialization:</span>
                  <span className="ml-2 text-gray-900">{doctorData.specialization}</span>
                </div>
                <div>
                  <span className="text-gray-600 font-medium">Age:</span>
                  <span className="ml-2 text-gray-900">{doctorData.age}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-600 font-medium">Address:</span>
                  <span className="ml-2 text-gray-900">{doctorData.address}</span>
                </div>
              </div>
              
              <div className="ml-8">
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnosis List Section */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3 flex justify-between items-center">
            <h2 className="text-lg font-semibold">Diagnosis List :</h2>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-1 rounded bg-orange-400 placeholder-orange-100 text-white text-sm focus:outline-none focus:bg-orange-300"
                />
              </div>
              <select className="bg-orange-400 text-white rounded px-3 py-1 text-sm focus:outline-none focus:bg-orange-300">
                <option>All Departments / Patients</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-orange-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 border-r border-orange-200">
                    S.No.
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 border-r border-orange-200">
                    Disease List
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 border-r border-orange-200">
                    Namaste Code
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 border-r border-orange-200">
                    ICD Code
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Total Cases
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDiagnosis.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                      {item.sNo}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                      {item.diseaseList}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-blue-600 border-r border-gray-200">
                      {item.namasteCode}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-green-600 border-r border-gray-200">
                      {item.icdCode}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.totalCases}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-gray-200 text-center">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium transition-colors">
              Show More...
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;