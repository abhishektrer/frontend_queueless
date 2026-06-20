import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getDashboardStats, getQueueStatus } from '../../services/adminService';
import {
  FaHospital,
  FaUniversity,
  FaCut,
  FaUsers,
  FaCalendarCheck,
  FaClock,
  FaChartLine,
  FaCheckCircle,
  FaBan,
  FaExclamationTriangle,
  FaChartBar,
  FaTachometerAlt,
} from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [queueStatus, setQueueStatus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    // Refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [dashboardResponse, queueResponse] = await Promise.all([
        getDashboardStats().catch(err => {
          console.error('Dashboard stats error:', err);
          return { success: false };
        }),
        getQueueStatus().catch(err => {
          console.error('Queue status error:', err);
          return { success: false };
        }),
      ]);

      if (dashboardResponse?.data?.success && dashboardResponse.data.stats) {
        setStats(dashboardResponse.data.stats);
      } else {
        console.error('Dashboard response:', dashboardResponse);
        toast.error('Failed to load dashboard statistics');
      }

      if (queueResponse?.data?.success && queueResponse.data.queueStatus) {
        setQueueStatus(queueResponse.data.queueStatus);
      }
    } catch (error) {
      console.error('Dashboard Error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getHealthScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthScoreBg = (score) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 75) return 'bg-blue-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <FaTachometerAlt className="text-blue-600" />
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Comprehensive overview of your smart queue management platform
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-red-500 text-lg mb-4">Failed to load dashboard data</p>
          <p className="text-gray-600 mb-6">
            Please make sure the backend is running and try refreshing the page.
          </p>
          <button
            onClick={fetchDashboardData}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Retry Loading Data
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaTachometerAlt className="text-blue-600" />
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Comprehensive overview of your smart queue management platform
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Appointments */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Appointments</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.overview.totalAppointments}
              </p>
              <p className="text-sm text-green-600 mt-2">
                +{stats.overview.todayAppointments} today
              </p>
            </div>
            <div className="bg-blue-100 p-4 rounded-full">
              <FaCalendarCheck className="text-blue-600 text-2xl" />
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Users</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.overview.totalUsers}
              </p>
              <p className="text-sm text-gray-600 mt-2">Active users</p>
            </div>
            <div className="bg-green-100 p-4 rounded-full">
              <FaUsers className="text-green-600 text-2xl" />
            </div>
          </div>
        </div>

        {/* Queue Health Score */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Queue Health</p>
              <p className={`text-3xl font-bold mt-2 ${getHealthScoreColor(stats.performance.queueHealth)}`}>
                {stats.performance.queueHealth}/100
              </p>
              <p className="text-sm text-gray-600 mt-2">System performance</p>
            </div>
            <div className={`${getHealthScoreBg(stats.performance.queueHealth)} p-4 rounded-full`}>
              <FaChartLine className={`${getHealthScoreColor(stats.performance.queueHealth)} text-2xl`} />
            </div>
          </div>
        </div>

        {/* Average Wait Time */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Avg Wait Time</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.performance.avgWaitTime} min
              </p>
              <p className="text-sm text-gray-600 mt-2">Average duration</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-full">
              <FaClock className="text-purple-600 text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Categories Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaHospital className="text-red-500" />
              Hospitals
            </h3>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
              {stats.overview.totalHospitals} Active
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Appointments:</span>
              <span className="font-semibold">{stats.categoryBreakdown.hospital}</span>
            </div>
            <Link
              to="/admin/hospitals"
              className="block text-center bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors mt-4"
            >
              Manage Hospitals
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaUniversity className="text-blue-500" />
              Banks
            </h3>
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
              {stats.overview.totalBanks} Active
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Appointments:</span>
              <span className="font-semibold">{stats.categoryBreakdown.bank}</span>
            </div>
            <Link
              to="/admin/banks"
              className="block text-center bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors mt-4"
            >
              Manage Banks
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaCut className="text-purple-500" />
              Salons
            </h3>
            <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
              {stats.overview.totalSalons} Active
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Appointments:</span>
              <span className="font-semibold">{stats.categoryBreakdown.salon}</span>
            </div>
            <Link
              to="/admin/salons"
              className="block text-center bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors mt-4"
            >
              Manage Salons
            </Link>
          </div>
        </div>
      </div>

      {/* Status Breakdown & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Status Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaChartBar className="text-blue-600" />
            Appointment Status Breakdown
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded">
                  <FaClock className="text-yellow-600" />
                </div>
                <span className="text-gray-700">Waiting</span>
              </div>
              <span className="text-xl font-bold text-yellow-600">{stats.statusBreakdown.waiting}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded">
                  <FaUsers className="text-blue-600" />
                </div>
                <span className="text-gray-700">Serving</span>
              </div>
              <span className="text-xl font-bold text-blue-600">{stats.statusBreakdown.serving}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded">
                  <FaCheckCircle className="text-green-600" />
                </div>
                <span className="text-gray-700">Completed</span>
              </div>
              <span className="text-xl font-bold text-green-600">{stats.statusBreakdown.completed}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 p-2 rounded">
                  <FaBan className="text-red-600" />
                </div>
                <span className="text-gray-700">Cancelled</span>
              </div>
              <span className="text-xl font-bold text-red-600">{stats.statusBreakdown.cancelled}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 p-2 rounded">
                  <FaExclamationTriangle className="text-orange-600" />
                </div>
                <span className="text-gray-700">No Shows</span>
              </div>
              <span className="text-xl font-bold text-orange-600">{stats.statusBreakdown.noShows}</span>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            {/* Queue Health Breakdown */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Queue Health Score</span>
                <span className={`font-bold ${getHealthScoreColor(stats.performance.queueHealth)}`}>
                  {stats.performance.queueHealth}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    stats.performance.queueHealth >= 90 ? 'bg-green-500' :
                    stats.performance.queueHealth >= 75 ? 'bg-blue-500' :
                    stats.performance.queueHealth >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${stats.performance.queueHealth}%` }}
                ></div>
              </div>
            </div>

            {/* Completion Rate */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Completion Rate</span>
                <span className="font-bold text-green-600">{stats.performance.completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full"
                  style={{ width: `${stats.performance.completionRate}%` }}
                ></div>
              </div>
            </div>

            {/* No Show Rate */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">No Show Rate</span>
                <span className="font-bold text-orange-600">{stats.performance.noShowRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-orange-500 h-3 rounded-full"
                  style={{ width: `${stats.performance.noShowRate}%` }}
                ></div>
              </div>
            </div>

            {/* Cancellation Rate */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Cancellation Rate</span>
                <span className="font-bold text-red-600">{stats.performance.cancellationRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-red-500 h-3 rounded-full"
                  style={{ width: `${stats.performance.cancellationRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/queue-management"
            className="bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors text-center font-semibold"
          >
            📋 Queue Management
          </Link>
          <Link
            to="/admin/ai-insights"
            className="bg-purple-500 text-white py-3 px-6 rounded-lg hover:bg-purple-600 transition-colors text-center font-semibold"
          >
            🤖 AI Insights
          </Link>
          <Link
            to="/admin/hospitals"
            className="bg-green-500 text-white py-3 px-6 rounded-lg hover:bg-green-600 transition-colors text-center font-semibold"
          >
            ⚙️ Manage Entities
          </Link>
        </div>
      </div>

      {/* Real-Time Queue Status */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Real-Time Queue Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {queueStatus.map((queue) => (
            <div key={queue.category} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                {queue.category === 'Hospital' && <FaHospital className="text-red-500" />}
                {queue.category === 'Bank' && <FaUniversity className="text-blue-500" />}
                {queue.category === 'Salon' && <FaCut className="text-purple-500" />}
                {queue.category}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Waiting:</span>
                  <span className="font-semibold text-yellow-600">{queue.waiting}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Serving:</span>
                  <span className="font-semibold text-blue-600">{queue.serving}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
