import { createContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // this tells our app “don’t render stuff yet we’re still figuring out who the user is.” 
  
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      // ✅ Get current session (persists user even after reload)
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        console.log('Session fetch error:', error.message);
      } else if (mounted) {
        setUser(session?.user ?? null);
      }

      setLoading(false);
    };

    init();

    // ✅ Listen for login/logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // ✅ Register user
  async function register(email, password) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    setUser(data.user);
    return data.user;
  }

  // ✅ Login user
  async function login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new Error(error.message);
    setUser(data.user);
    return data.user;
  }

  // ✅ Logout user
  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
    setUser(null);
  }



  return (
    <UserContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}
