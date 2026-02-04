import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

function VisitorPass() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [visitorData, setVisitorData] = useState(null);

  useEffect(() => {
    if (location.state) {
      setVisitorData(location.state);
    }
  }, [location.state]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Redirect if no data
  if (!visitorData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Visitor Data</h2>
          <p className="text-gray-600 mb-6">Please complete the registration form first.</p>
          <Link
            to="/register"
            className="inline-block bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-200 font-semibold"
          >
            Go to Registration
          </Link>
        </div>
      </div>
    );
  }

  const getPurposeLabel = (purpose) => {
    const labels = {
      meeting: 'Business Meeting',
      interview: 'Interview',
      delivery: 'Delivery',
      maintenance: 'Maintenance',
      other: 'Other'
    };
    return labels[purpose] || purpose;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Visitor Pass Generated</h1>
          <p className="text-gray-600">Please present this pass at the reception</p>
        </div>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Pass Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-extrabold mb-1 tracking-wide drop-shadow-lg">mycompany</h2>
                <p className="text-xl font-semibold tracking-wider">VISITOR PASS</p>
                <p className="text-blue-100">Access Authorized</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{visitorData.passId}</div>
                <div className="text-sm text-blue-100">Pass ID</div>
              </div>
            </div>
          </div>

          {/* Pass Body */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Visitor Photo Placeholder */}
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-4xl font-bold text-gray-500">
                    {visitorData.firstName[0]}{visitorData.lastName[0]}
                  </div>
                </div>
                <p className="text-sm text-gray-500 text-center">Visitor Photo</p>
              </div>

              {/* Visitor Details */}
              <div className="md:col-span-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                    <p className="font-semibold text-gray-800">{visitorData.firstName} {visitorData.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Company</p>
                    <p className="font-semibold text-gray-800">{visitorData.company || 'N/A'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="font-semibold text-gray-800">{visitorData.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="font-semibold text-gray-800">{visitorData.phone}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Purpose of Visit</p>
                    <p className="font-semibold text-gray-800">{getPurposeLabel(visitorData.purpose)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Host/Contact Person</p>
                    <p className="font-semibold text-gray-800">{visitorData.hostName}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Visit Date</p>
                    <p className="font-semibold text-gray-800">{formatDate(visitorData.visitDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Expected Time</p>
                    <p className="font-semibold text-gray-800">{visitorData.visitTime}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-1">Check-in Time</p>
                  <p className="font-semibold text-gray-800">{visitorData.checkInTime}</p>
                </div>

                {visitorData.notes && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Notes</p>
                    <p className="font-semibold text-gray-800">{visitorData.notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* QR Code Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Scan this QR code at security checkpoints</p>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-green-600">Active Pass</span>
                  </div>
                </div>
                <div className="w-32 h-32 bg-gray-900 rounded-lg flex items-center justify-center">
                  <div className="text-white text-xs text-center p-4">
                    <div className="grid grid-cols-8 gap-1">
                      {[...Array(64)].map((_, i) => (
                        <div key={i} className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-white' : 'bg-gray-900'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pass Footer */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-yellow-800 mb-2">Important Instructions:</h4>
                <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                  <li>Keep this pass visible at all times</li>
                  <li>Return the pass when leaving the premises</li>
                  <li>Follow all security protocols</li>
                  <li>Valid for single day use only</li>
                </ul>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold">
                  Download Pass
                </button>
                <button className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition duration-200 font-semibold">
                  Print Pass
                </button>
                <button className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition duration-200 font-semibold">
                  Email Pass
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex gap-4">
                  <Link 
                    to="/visitor-dashboard" 
                    className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold text-center"
                  >
                    View Dashboard
                  </Link>
                  <Link 
                    to="/register" 
                    className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-300 transition duration-200 font-semibold text-center"
                  >
                    New Registration
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition duration-200 font-semibold"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Pass generated on: {visitorData.generatedAt}</p>
        </div>
      </div>
    </div>
  );
}

export default VisitorPass;
