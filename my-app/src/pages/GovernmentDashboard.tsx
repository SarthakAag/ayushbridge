
import React, { useState } from 'react';
import { BarChart3, Users, TrendingUp, MapPin, FileText, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import { diseases } from '../data/diseases';
import { useAuth } from '../context/AuthContext';

function GovernmentDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'reports' | 'policies'>('overview');
  const { user } = useAuth();

  // Mock government data for August 2025
  const executiveSummary = {
    month: 'August 2025',
    totalDiagnoses: 15240,
    dualCodedCases: 65,
    lastMonthPercentage: 58,
    insuranceEligibleClaims: 3200,
    nationalInteroperabilityScore: 6000
  };

  // Top 5 Conditions data
  const topConditions = [
    {
      sNo: 1,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    },
    {
      sNo: 2,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    },
    {
      sNo: 3,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    },
    {
      sNo: 4,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    },
    {
      sNo: 5,
      diseaseList: 'Amavata',
      namasteCode: 'AYU-305',
      icdCode: 'ICD-11 FA20',
      totalCases: '2,100 cases'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Dashboard Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">NATIONAL AYUSH HEALTH CODING DASHBOARD</h2>
          </div>
        </div>

        {/* Executive Summary Section */}
        <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
          <div className="bg-gray-600 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">Executive Summary - {executiveSummary.month}</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Total Diagnoses Recorded:</div>
                <div className="text-2xl font-bold text-blue-600">{executiveSummary.totalDiagnoses.toLocaleString()}</div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">% of Dual-Coded Cases:</div>
                <div className="text-2xl font-bold text-green-600">
                  {executiveSummary.dualCodedCases}% 
                  <span className="text-sm text-gray-500 ml-2">(Last month: {executiveSummary.lastMonthPercentage}%)</span>
                </div>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Insurance Eligible Claims:</div>
                <div className="text-2xl font-bold text-purple-600">{executiveSummary.insuranceEligibleClaims.toLocaleString()}</div>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg md:col-span-2 lg:col-span-3">
                <div className="text-sm text-gray-600 mb-1">National Interoperability Score:</div>
                <div className="text-2xl font-bold text-orange-600">{executiveSummary.nationalInteroperabilityScore.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top 5 Conditions Section */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">Top 5 Conditions (NAMASTE + ICD-11 Mappings)</h2>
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
                {topConditions.map((condition, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                      {condition.sNo}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                      {condition.diseaseList}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-blue-600 border-r border-gray-200">
                      {condition.namasteCode}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-green-600 border-r border-gray-200">
                      {condition.icdCode}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {condition.totalCases}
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

        {/* Additional Analytics Section */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Monthly Trends
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-green-800">Coding Accuracy</span>
                <span className="text-green-600 font-semibold">↗ +5.2%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800">System Adoption</span>
                <span className="text-blue-600 font-semibold">↗ +12.8%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="text-purple-800">Data Quality Score</span>
                <span className="text-purple-600 font-semibold">→ 94.2%</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Regional Performance
            </h3>
            <div className="space-y-3">
              {['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Gujarat'].map((state, index) => {
                const scores = [92, 89, 87, 85, 83];
                return (
                  <div key={state} className="flex items-center justify-between">
                    <span className="text-gray-700">{state}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${scores[index]}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-8">
                        {scores[index]}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GovernmentDashboard;