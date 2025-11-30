import { supabase } from '../lib/supabase';

export const userService = {
  async getAllEmployees() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    return { data, error };
  },

  async getEmployeeById(id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    return { data, error };
  },
};
