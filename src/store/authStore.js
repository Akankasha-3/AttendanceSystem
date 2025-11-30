import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export const useAuthStore = create((set) => ({
  user: null,
  session: null,
  loading: true,
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setLoading: (loading) => set({ loading }),

  signIn: async (email, password) => {
    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        return { error: authError.message };
      }

      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (userError || !userData) {
        return { error: 'User data not found' };
      }

      set({ user: userData, session: authData.session });
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  },

  signUp: async (data) => {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        return { error: authError.message };
      }

      if (!authData.user) {
        return { error: 'Failed to create auth user' };
      }

      const { error: insertError } = await supabase.from('users').insert({
        id: authData.user.id,
        email: data.email,
        password: 'hashed',
        name: data.name,
        role: data.role,
        employee_id: data.employee_id,
        department: data.department,
      });

      if (insertError) {
        return { error: insertError.message };
      }

      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .maybeSingle();

      set({ user: userData, session: authData.session });
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null });
  },

  fetchUser: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        set({ user: null, session: null, loading: false });
        return;
      }

      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .maybeSingle();

      set({ user: userData, session, loading: false });
    } catch (error) {
      set({ user: null, session: null, loading: false });
    }
  },
}));
