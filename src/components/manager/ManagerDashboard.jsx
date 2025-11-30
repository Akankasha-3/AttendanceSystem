import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { attendanceService } from '../../services/attendanceService';
import { userService } from '../../services/userService';
import {
  Users,
  Calendar,
  TrendingUp,
  LogOut,
  FileDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Menu,
  X,
} from 'lucide-react';
import { format } from 'date-fns';

export default function ManagerDashboard() {
  const { user, signOut } = useAuthStore();
  const [todayStatus, setTodayStatus] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [teamSummary, setTeamSummary] = useState(null);
  const [allAttendance, setAllAttendance] = useState([]);
  const [filteredAttendance, setFilteredAttendance] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (user?.role === 'manager') {
      loadDashboardData();
    }
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [allAttendance, filterStatus, filterDate]);

  const loadDashboardData = async () => {
    const [todayRes, summaryRes, employeesRes, attendanceRes] = await Promise.all([
      attendanceService.getTodayStatus(),
      attendanceService.getTeamSummary(),
      userService.getAllEmployees(),
      attendanceService.getAllAttendance(),
    ]);

    setTodayStatus(todayRes.data || []);
    setTeamSummary(summaryRes.data);
    setAllEmployees(employeesRes.data || []);
    setAllAttendance(attendanceRes.data || []);
  };

  const applyFilters = () => {
    let filtered = [...allAttendance];

    if (filterStatus !== 'all') {
      filtered = filtered.filter((a) => a.status === filterStatus);
    }

    if (filterDate) {
      filtered = filtered.filter((a) => a.date === filterDate);
    }

    setFilteredAttendance(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Employee ID', 'Name', 'Department', 'Check In', 'Check Out', 'Hours', 'Status'];
    const rows = filteredAttendance.map((a) => [
      a.date,
      a.users?.employee_id || '',
      a.users?.name || '',
      a.users?.department || '',
      a.check_in_time ? format(new Date(a.check_in_time), 'hh:mm a') : '',
      a.check_out_time ? format(new Date(a.check_out_time), 'hh:mm a') : '',
      a.total_hours?.toFixed(2) || '0',
      a.status,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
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

 
  const presentToday = todayStatus.filter((a) => a.status === 'present' || a.status === 'late');
  const lateToday = todayStatus.filter((a) => a.status === 'late');

  // Absentees = employees without attendance today
  const todayUserIds = todayStatus.map((a) => a.user_id);
  const absentToday = allEmployees.filter((e) => e.role === 'employee' && !todayUserIds.includes(e.id));

  const totalEmployees = allEmployees.filter((e) => e.role === 'employee').length;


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
                <p className="text-xs text-gray-400">Manager Portal</p>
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
            Team <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Overview</span>
          </h2>
          <p className="text-gray-400">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: Users,
              label: 'Total Employees',
              value: totalEmployees,
              color: 'from-blue-500 to-blue-600',
              lightBg: 'bg-blue-500/20',
            },
            {
              icon: CheckCircle,
              label: 'Present Today',
              value: presentToday.length,
              color: 'from-emerald-500 to-emerald-600',
              lightBg: 'bg-emerald-500/20',
            },
            {
              icon: AlertCircle,
              label: 'Late Arrivals',
              value: lateToday.length,
              color: 'from-yellow-500 to-yellow-600',
              lightBg: 'bg-yellow-500/20',
            },
            {
              icon: XCircle,
              label: 'Absent Today',
              value: absentToday.length, 
              color: 'from-red-500 to-red-600',
              lightBg: 'bg-red-500/20',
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
                    <p className="text-4xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.lightBg}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Monthly Summary */}
        <div className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            <h3 className="text-2xl font-bold">Monthly Summary</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Present', value: teamSummary?.present || 0, color: 'from-emerald-500/20 to-emerald-600/10', textColor: 'text-emerald-400' },
              { label: 'Late', value: teamSummary?.late || 0, color: 'from-yellow-500/20 to-yellow-600/10', textColor: 'text-yellow-400' },
              { label: 'Absent', value: teamSummary?.absent || 0, color: 'from-red-500/20 to-red-600/10', textColor: 'text-red-400' },
              { label: 'Half Day', value: teamSummary?.halfDay || 0, color: 'from-orange-500/20 to-orange-600/10', textColor: 'text-orange-400' },
            ].map((item, idx) => (
              <div key={idx} className={`text-center p-6 rounded-2xl bg-gradient-to-br ${item.color}`}>
                <p className={`text-3xl font-bold ${item.textColor}`}>{item.value}</p>
                <p className="text-sm text-gray-400 mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Records */}
        <div className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-blue-400" />
              <h3 className="text-2xl font-bold">Attendance Records</h3>
            </div>
            <button
              onClick={exportToCSV}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-2 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 font-semibold"
            >
              <FileDown className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-300 mb-2">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/10 border border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 outline-none transition-all text-white"
              >
                <option value="all" className="bg-slate-900">All Status</option>
                <option value="present" className="bg-slate-900">Present</option>
                <option value="late" className="bg-slate-900">Late</option>
                <option value="absent" className="bg-slate-900">Absent</option>
                <option value="half-day" className="bg-slate-900">Half Day</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-300 mb-2">Filter by Date</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/10 border border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 outline-none transition-all text-white"
              />
            </div>
            {(filterStatus !== 'all' || filterDate) && (
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterStatus('all');
                    setFilterDate('');
                  }}
                  className="px-6 py-3 text-gray-300 hover:text-blue-400 font-semibold transition-colors"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">Date</th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Employee
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-semibold text-gray-300">
                    Department
                  </th>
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
                {filteredAttendance.slice(0, 50).map((attendance) => (
                  <tr key={attendance.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-sm text-white">
                      {format(new Date(attendance.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm font-medium text-white">
                          {attendance.users?.name || 'Unknown'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {attendance.users?.employee_id || 'N/A'}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-300">
                      {attendance.users?.department || 'N/A'}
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
