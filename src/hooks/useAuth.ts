import { useState, useEffect } from 'react';
import { getAuth, subscribe, AuthState } from '../store/authStore';

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>(getAuth());
  useEffect(() => {
    const unsub = subscribe(() => setState({ ...getAuth() }));
    return unsub;
  }, []);
  return state;
}
