
import React from 'react';
import { LogOut, Shield, User, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Header() {
  const { user, logout } = useAuth();

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'patient':
        return <User className="w-5 h-5" />;
      case 'doctor':
        return <Stethoscope className="w-5 h-5" />;
      case 'government':
        return <Shield className="w-5 h-5" />;
      default:
        return <User className="w-5 h-5" />;
    }
  };

  const getRoleTitle = () => {
    switch (user?.role) {
      case 'patient':
        return 'Patient Portal';
      case 'doctor':
        return 'Medical Professional Portal';
      case 'government':
        return 'Government Health Dashboard';
      default:
        return 'Healthcare Portal';
    }
  };

  return (
    <header className="bg-blue-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {getRoleIcon()}
              <h1 className="text-2xl font-bold text-white">
                National Health Portal
              </h1>
            </div>
            <div className="hidden sm:block">
              <span className="text-blue-200 text-sm">
                {getRoleTitle()}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <div className="text-white font-medium">{user?.name}</div>
              <div className="text-blue-200 text-sm capitalize">
                {user?.role} {user?.specialization && `• ${user.specialization}`}
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;