import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { visitorAPI } from '../services/api';

function SecurityScanner() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [passId, setPassId] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };




  const handleScan = async (e) => {
    e.preventDefault();
    setIsScanning(true);
    setError('');
    setScanResult(null);

    try {
      const response = await visitorAPI.getVisitorById(passId.toUpperCase());
      
      if (response.success) {
        setScanResult({
          success: true,
          visitor: response.data
        });
      } else {
        setScanResult({
          success: false,
          message: response.message || 'Visitor not found'
        });
      }
    } catch (err) {
      console.error('Scan error:', err);
      setError('Failed to verify pass. Please ensure the backend server is running.');
      setScanResult({
        success: false,
        message: 'System error. Unable to verify pass.'
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleCheckIn = async (passId) => {
    try {
      const response = await visitorAPI.checkInVisitor(passId);
      if (response.success) {
        // Refresh scan to show updated status
        const updatedVisitor = await visitorAPI.getVisitorById(passId);
        if (updatedVisitor.success) {
          setScanResult({
            success: true,
            visitor: updatedVisitor.data
          });
        }
      }
    } catch (err) {
      console.error('Check-in error:', err);
      alert('Failed to check in visitor. Please try again.');
    }
  };

  const handleCheckOut = async (passId) => {
    try {
      const response = await visitorAPI.checkOutVisitor(passId);
      if (response.success) {
        // Refresh scan to show updated status
        const updatedVisitor = await visitorAPI.getVisitorById(passId);
        if (updatedVisitor.success) {
          setScanResult({
            success: true,
            visitor: updatedVisitor.data
          });
        }
      }
    } catch (err) {
      console.error('Check-out error:', err);
      alert('Failed to check out visitor. Please try again.');
    }
  };

  const resetScan = () => {
    setPassId('');
    setScanResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent mb-1">mycompany</h1>
              <h2 className="text-xl font-bold text-gray-800">Security Scanner</h2>
              <p className="text-sm text-gray-600">Welcome, {user?.name || 'Security Personnel'}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Role</p>
                <p className="text-sm font-semibold text-blue-600 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scanner Section */}
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Scan Visitor Pass</h2>
              <p className="text-gray-600">Enter pass ID or scan QR code</p>
            </div>

            <form onSubmit={handleScan} className="space-y-6">
              <div>
                <label htmlFor="passId" className="block text-sm font-medium text-gray-700 mb-2">
                  Pass ID
                </label>
                <input
                  type="text"
                  id="passId"
                  value={passId}
                  onChange={(e) => setPassId(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  placeholder="VP-2026-XXX"
                  disabled={isScanning}
                />
              </div>

              <button
                type="submit"
                disabled={!passId || isScanning}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {isScanning ? 'Scanning...' : 'Scan Pass'}
              </button>
            </form>
          </div>

          {/* Scan Result Section */}
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Scan Result</h3>
            
            {!scanResult ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500">No pass scanned yet</p>
                <p className="text-sm text-gray-400 mt-2">Enter a pass ID above to verify</p>
              </div>
            ) : scanResult.success ? (
              <div>
                {/* Success - Show Visitor Info */}
                <div className={`mb-6 p-4 rounded-lg ${
                  scanResult.visitor.status === 'Active' || scanResult.visitor.status === 'Checked In'
                    ? 'bg-green-100 border-2 border-green-400' 
                    : 'bg-red-100 border-2 border-red-400'
                }`}>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      scanResult.visitor.status === 'Active' || scanResult.visitor.status === 'Checked In' ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                    }`}></div>
                    <span className={`font-bold text-lg ${
                      scanResult.visitor.status === 'Active' || scanResult.visitor.status === 'Checked In' ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {scanResult.visitor.status === 'Active' || scanResult.visitor.status === 'Checked In' ? '✓ VALID PASS' : '✗ EXPIRED/CHECKED OUT'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl font-bold text-gray-600">
                        {scanResult.visitor.firstName?.[0]}{scanResult.visitor.lastName?.[0]}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">
                        {scanResult.visitor.firstName} {scanResult.visitor.lastName}
                      </h4>
                      <p className="text-gray-600">{scanResult.visitor.company || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Pass ID</p>
                      <p className="font-semibold text-gray-800">{scanResult.visitor.passId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Purpose of Visit</p>
                      <p className="font-semibold text-gray-800">{scanResult.visitor.purpose}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Meeting With</p>
                      <p className="font-semibold text-gray-800">{scanResult.visitor.personToMeet || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Department</p>
                      <p className="font-semibold text-gray-800">{scanResult.visitor.department || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Visit Date/Time</p>
                      <p className="font-semibold text-gray-800">
                        {scanResult.visitor.visitDate} {scanResult.visitor.visitTime}
                      </p>
                    </div>
                    {scanResult.visitor.checkIn && (
                      <div>
                        <p className="text-sm text-gray-500">Check-in Time</p>
                        <p className="font-semibold text-gray-800">
                          {new Date(scanResult.visitor.checkIn).toLocaleTimeString()}
                        </p>
                      </div>
                    )}
                    {scanResult.visitor.checkOut && (
                      <div>
                        <p className="text-sm text-gray-500">Check-out Time</p>
                        <p className="font-semibold text-gray-800">
                          {new Date(scanResult.visitor.checkOut).toLocaleTimeString()}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <p className="font-semibold text-gray-800">{scanResult.visitor.status}</p>
                    </div>
                  </div>

                  {/* Check-in/Check-out Buttons */}
                  <div className="flex gap-3 mt-4">
                    {scanResult.visitor.status === 'Active' && !scanResult.visitor.checkIn && (
                      <button
                        onClick={() => handleCheckIn(scanResult.visitor.passId)}
                        className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition font-semibold"
                      >
                        Check In
                      </button>
                    )}
                    {scanResult.visitor.status === 'Checked In' && (
                      <button
                        onClick={() => handleCheckOut(scanResult.visitor.passId)}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-semibold"
                      >
                        Check Out
                      </button>
                    )}
                  </div>
                </div>

                <button
                  onClick={resetScan}
                  className="w-full mt-6 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200 font-semibold"
                >
                  Scan Another Pass
                </button>
              </div>
            ) : (
              <div>
                {/* Error - Invalid Pass */}
                <div className="mb-6 p-4 bg-red-100 border-2 border-red-400 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-6 h-6 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="font-bold text-lg text-red-800">INVALID PASS</span>
                  </div>
                </div>

                <div className="text-center py-8">
                  <p className="text-gray-700 mb-2">{scanResult.message}</p>
                  <p className="text-sm text-gray-500">Please contact reception or administrator</p>
                </div>

                <button
                  onClick={resetScan}
                  className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200 font-semibold"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Recent Scans */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-800">VP-2026-001 - John Doe</span>
              </div>
              <span className="text-xs text-gray-500">Verified - 2 mins ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-800">VP-2026-002 - Alice Johnson</span>
              </div>
              <span className="text-xs text-gray-500">Verified - 15 mins ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-800">VP-2026-999 - Unknown</span>
              </div>
              <span className="text-xs text-gray-500">Invalid - 30 mins ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecurityScanner;
