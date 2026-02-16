
import React from 'react';
import { useAppState } from '../state/store';
import { USERS } from '../constants';
import { LogIn } from 'lucide-react';

export const Login = () => {
  const { setCurrentUser } = useAppState();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">P</div>
          <h1 className="text-2xl font-bold text-slate-900">Pak-EmissionTrack</h1>
          <p className="text-slate-500 text-sm">Secure Entry Portal for Official Use</p>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Simulated Access Roles</p>
          {USERS.map(user => (
            <button
              key={user.id}
              onClick={() => setCurrentUser(user)}
              className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
            >
              <div className="text-left">
                <p className="font-semibold text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-500">{user.role.replace('_', ' ')}</p>
              </div>
              <LogIn className="text-slate-300 group-hover:text-emerald-500" size={20} />
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          This system is protected by the Environmental Protection Act, 1997.
        </p>
      </div>
    </div>
  );
};
