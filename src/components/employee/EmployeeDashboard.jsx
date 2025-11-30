import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { attendanceService } from '../../services/attendanceService';
import {
  Clock,
  Calendar,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { format } from 'date-fns';

export default function EmployeeDashboard() {
  const { user, signOut } = useAuthStore();
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [summary, setSummary] = useState(null);
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    const [todayRes, summaryRes, historyRes] = await Promise.all([
      attendanceService.getTodayAttendance(user.id),
      attendanceService.getMySummary(user.id),
      attendanceService.getMyHistory(user.id),
    ]);

    setTodayAttendance(todayRes.data);
    setSummary(summaryRes.data);
    setRecentAttendance(historyRes.data?.slice(0, 7) || []);
  };

  const handleCheckIn = async () => {
    if (!user) return;
    setLoading(true);
    await attendanceService.checkIn(user.id);
    await loadDashboardData();
    setLoading(false);
  };

  const handleCheckOut = async () => {
    if (!user) return;
    setLoading(true);
    await attendanceService.checkOut(user.id);
    await loadDashboardData();
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'text-emerald-400 bg-emerald-400/20';
      case 'late':
        return 'text-yellow-400 bg-yellow-400/20';
      case 'absent':
        return 'text-red-400 bg-red-400/20';
      case 'half-day':
        return 'text-orange-400 bg-orange-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-40 backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">AttendanceHub</h1>
                <p className="text-xs text-gray-400">Employee Portal</p>
              </div>
            </div>

            {/* Desktop Controls */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.employee_id}</p>
              </div>
              <button
                onClick={() => signOut()}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.employee_id}</p>
              </div>
              <button
                onClick={() => signOut()}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">{user?.name?.split(' ')[0]}</span>
          </h2>
          <p className="text-gray-400">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>

        {/* Check In/Out Card */}
        <div className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Today's Attendance</h3>
              {todayAttendance ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400">Status:</span>
                    <span
                      className={`px-4 py-2 rounded-xl text-sm font-bold ${getStatusColor(
                        todayAttendance.status
                      )}`}
                    >
                      {todayAttendance.status.charAt(0).toUpperCase() +
                        todayAttendance.status.slice(1)}
                    </span>
                  </div>
                  <div className="text-gray-300">
                    <span className="text-gray-400">Check In:</span>{' '}
                    {format(new Date(todayAttendance.check_in_time), 'hh:mm a')}
                  </div>
                  {todayAttendance.check_out_time && (
                    <div className="text-gray-300">
                      <span className="text-gray-400">Check Out:</span>{' '}
                      {format(new Date(todayAttendance.check_out_time), 'hh:mm a')}
                    </div>
                  )}
                  {todayAttendance.total_hours > 0 && (
                    <div className="text-gray-300 font-semibold">
                      <span className="text-gray-400">Total Hours:</span>{' '}
                      {todayAttendance.total_hours.toFixed(2)}h
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-400">Not checked in yet today</p>
              )}
            </div>

            <div className="flex flex-col space-y-3 mt-6 md:mt-0">
              {!todayAttendance ? (
                <button
                  onClick={handleCheckIn}
                  disabled={loading}
                  className="px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 disabled:opacity-50 min-w-40"
                >
                  {loading ? 'Checking In...' : 'Check In'}
                </button>
              ) : !todayAttendance.check_out_time ? (
                <button
                  onClick={handleCheckOut}
                  disabled={loading}
                  className="px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300 disabled:opacity-50 min-w-40"
                >
                  {loading ? 'Checking Out...' : 'Check Out'}
                </button>
              ) : (
                <div className="text-emerald-400 flex items-center space-x-2 font-bold text-lg">
                  <CheckCircle className="w-5 h-5" />
                  <span>Completed</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: CheckCircle,
              label: 'Present Days',
              value: summary?.present || 0,
              color: 'from-emerald-500 to-emerald-600',
              lightBg: 'bg-emerald-500/20',
            },
            {
              icon: AlertCircle,
              label: 'Late Days',
              value: summary?.late || 0,
              color: 'from-yellow-500 to-yellow-600',
              lightBg: 'bg-yellow-500/20',
            },
            {
              icon: XCircle,
              label: 'Absent Days',
              value: summary?.absent || 0,
              color: 'from-red-500 to-red-600',
              lightBg: 'bg-red-500/20',
            },
            {
              icon: TrendingUp,
              label: 'Total Hours',
              value: summary?.totalHours?.toFixed(1) || 0,
              unit: 'h',
              color: 'from-blue-500 to-indigo-600',
              lightBg: 'bg-blue-500/20',
            },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 hover:border-white/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                    <p className="text-4xl font-bold">
                      {stat.value}
                      {stat.unit && <span className="text-2xl">{stat.unit}</span>}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.lightBg}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Attendance */}
        <div className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Calendar className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-bold">Recent Attendance</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">Date</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Check In
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Check Out
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Hours
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentAttendance.length > 0 ? (
                  recentAttendance.map((attendance) => (
                    <tr key={attendance.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 text-sm text-white">
                        {format(new Date(attendance.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-300">
                        {attendance.check_in_time
                          ? format(new Date(attendance.check_in_time), 'hh:mm a')
                          : '-'}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-300">
                        {attendance.check_out_time
                          ? format(new Date(attendance.check_out_time), 'hh:mm a')
                          : '-'}
                      </td>
                      <td className="py-4 px-4 text-sm text-white">
                        {attendance.total_hours ? `${attendance.total_hours.toFixed(2)}h` : '-'}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(
                            attendance.status
                          )}`}
                        >
                          {attendance.status.charAt(0).toUpperCase() + attendance.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-8 px-4 text-center text-gray-400">
                      No attendance records yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
