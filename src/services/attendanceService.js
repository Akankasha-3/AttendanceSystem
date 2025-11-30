import { supabase } from '../lib/supabase';
import { format, startOfMonth, endOfMonth } from 'date-fns';

export const attendanceService = {
  async checkIn(userId) {
    const today = format(new Date(), 'yyyy-MM-dd');
    const now = new Date();
    const checkInTime = now.toISOString();

    const hour = now.getHours();
    const status = hour >= 9 ? 'late' : 'present';

    const { data, error } = await supabase
      .from('attendance')
      .insert({
        user_id: userId,
        date: today,
        check_in_time: checkInTime,
        status,
        total_hours: 0,
      })
      .select()
      .single();

    return { data, error };
  },

  async checkOut(userId) {
    const today = format(new Date(), 'yyyy-MM-dd');
    const now = new Date();

    const { data: attendance, error: fetchError } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .maybeSingle();

    if (fetchError || !attendance) {
      return { data: null, error: fetchError || new Error('No check-in found') };
    }

    const checkInTime = new Date(attendance.check_in_time);
    const totalHours = (now.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);

    const { data, error } = await supabase
      .from('attendance')
      .update({
        check_out_time: now.toISOString(),
        total_hours: parseFloat(totalHours.toFixed(2)),
      })
      .eq('id', attendance.id)
      .select()
      .single();

    return { data, error };
  },

  async getTodayAttendance(userId) {
    const today = format(new Date(), 'yyyy-MM-dd');

    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .maybeSingle();

    return { data, error };
  },

  async getMyHistory(userId) {
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(100);

    return { data, error };
  },

  async getMySummary(userId) {
    const startDate = format(startOfMonth(new Date()), 'yyyy-MM-dd');
    const endDate = format(endOfMonth(new Date()), 'yyyy-MM-dd');

    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .gte('date', startDate)
      .lte('date', endDate);

    if (error) return { data: null, error };

    const summary = {
      present: data?.filter((a) => a.status === 'present').length || 0,
      late: data?.filter((a) => a.status === 'late').length || 0,
      absent: data?.filter((a) => a.status === 'absent').length || 0,
      halfDay: data?.filter((a) => a.status === 'half-day').length || 0,
      totalHours: data?.reduce((sum, a) => sum + (a.total_hours || 0), 0) || 0,
    };

    return { data: summary, error: null };
  },

  async getAllAttendance() {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        users:user_id (
          name,
          employee_id,
          department
        )
      `)
      .order('date', { ascending: false })
      .limit(500);

    return { data, error };
  },

  async getEmployeeAttendance(userId) {
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(100);

    return { data, error };
  },

  async getTeamSummary() {
    const startDate = format(startOfMonth(new Date()), 'yyyy-MM-dd');
    const endDate = format(endOfMonth(new Date()), 'yyyy-MM-dd');

    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate);

    if (error) return { data: null, error };

    const summary = {
      totalRecords: data?.length || 0,
      present: data?.filter((a) => a.status === 'present').length || 0,
      late: data?.filter((a) => a.status === 'late').length || 0,
      absent: data?.filter((a) => a.status === 'absent').length || 0,
      halfDay: data?.filter((a) => a.status === 'half-day').length || 0,
    };

    return { data: summary, error: null };
  },

  async getTodayStatus() {
    const today = format(new Date(), 'yyyy-MM-dd');

    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        users:user_id (
          name,
          employee_id,
          department
        )
      `)
      .eq('date', today);

    return { data, error };
  },
};
