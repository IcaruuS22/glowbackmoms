import { useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export const useSupabaseAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (rawEmail: string, rawPassword: string) => {
    const email = rawEmail.trim().toLowerCase();
    const password = rawPassword.trim();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (data.user) {
      await supabase.from('user_auth_events').insert([
        {
          user_id: data.user.id,
          event: 'sign_up',
          email: email,
          provider: 'email',
        },
      ]);
    }
    return { data, error };
  };

  const signIn = async (rawEmail: string, rawPassword: string) => {
    const email = rawEmail.trim().toLowerCase();
    const password = rawPassword.trim();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (data.user) {
      await supabase.from('user_auth_events').insert([
        {
          user_id: data.user.id,
          event: 'sign_in',
          email: email,
          provider: 'email',
        },
      ]);
    }
    return { data, error };
  };

  const signOut = async () => {
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      
      if (currentUser) {
        await supabase.from('user_auth_events').insert([
          {
            user_id: currentUser.id,
            event: 'sign_out',
            email: currentUser.email,
            provider: currentUser.app_metadata?.provider || 'email',
          },
        ]);
      }
    } catch (error) {
      // Ignore errors when logging auth events during logout
      console.warn('Could not log sign out event:', error);
    }
    
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  return {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  };
};