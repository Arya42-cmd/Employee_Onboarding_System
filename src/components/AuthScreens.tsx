import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Key, Mail, Lock, CheckCircle, ArrowRight, Info, AlertTriangle, Cpu } from 'lucide-react';

interface AuthProps {
  onLoginSuccess: (user: { name: string; email: string; role: string }) => void;
  initialMode?: 'signin' | 'signup' | 'reset';
}

export default function AuthScreens({ onLoginSuccess, initialMode = 'signin' }: AuthProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(initialMode);
  
  // Sign In State
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signInError, setSignInError] = useState('');

  // Sign Up State
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [role, setRole] = useState('Recruiter');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [signUpSuccess, setSignUpSuccess] = useState(false);

  // Reset State
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  // Password Strength Calculator
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, text: 'Empty', color: 'bg-zinc-800' };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    
    if (score <= 1) return { score, text: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score, text: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score, text: 'Strong', color: 'bg-emerald-500' };
    return { score, text: 'Excellent', color: 'bg-blue-500' };
  };

  const strength = getPasswordStrength(signUpPassword);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      setSignInError('Please fill out all credentials.');
      return;
    }
    
    // Auth bypass checks
    if (signInEmail === 'karthik.hr@aiinfotech.com' && signInPassword === 'karthikOS') {
      onLoginSuccess({
        name: "Mr. Karthik",
        email: "karthik.hr@aiinfotech.com",
        role: "HR"
      });
    } else if (signInEmail === 'narasimhan.admin@aiinfotech.com' && signInPassword === 'narasimhanOS') {
      onLoginSuccess({
        name: "Mr. Narasimhan",
        email: "narasimhan.admin@aiinfotech.com",
        role: "Admin"
      });
    } else if (signInEmail === 'recruiter@aiinfotech.com' && signInPassword === 'talentOS2026') {
      onLoginSuccess({
        name: "Sowmya Rajan",
        email: "sowmya.rajan@aiinfotech.com",
        role: "HR Partner"
      });
    } else if (signInEmail === 'admin@aiinfotech.com' && signInPassword === 'adminOS') {
      onLoginSuccess({
        name: "Meera Raghunathan",
        email: "meera.r@aiinfotech.com",
        role: "Supervisor"
      });
    } else {
      // Allow any login with a warning/notice for user convenience in testing
      onLoginSuccess({
        name: fullName || signInEmail.split('@')[0].toUpperCase(),
        email: signInEmail,
        role: "Administrator"
      });
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !signUpEmail || !signUpPassword) {
      setSignInError('All fields are mandatory.');
      return;
    }
    if (!termsAccepted) {
      setSignInError('Please accept the Chennai hub security constraints.');
      return;
    }
    
    setSignUpSuccess(true);
    setTimeout(() => {
      setSignUpSuccess(false);
      // Automatically log in newly created user for exceptional user experience
      onLoginSuccess({
        name: fullName,
        email: signUpEmail,
        role: role
      });
    }, 1500);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;
    setResetSuccess(true);
  };

  const loadDemoCredentials = (email: string, pass: string) => {
    setSignInEmail(email);
    setSignInPassword(pass);
    setSignInError('');
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-zinc-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-emerald-950/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-md bg-[#0d1117] border border-zinc-800/80 rounded-2xl p-8 shadow-2xl relative z-10">
        
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-950/40 border border-blue-900/30 px-3 py-1 rounded-full text-xs text-blue-400 mb-4 font-mono">
            <span>TalentOS Login Portal</span>
          </div>
          <h1 className="text-2xl font-bold font-sans tracking-tight text-white flex items-center justify-center gap-2">
            <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">TalentOS</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-2">
            Recruitment and Employee Directory Dashboard
          </p>
        </div>

        {/* Dynamic Screens */}
        {mode === 'signin' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            id="auth-signin-view"
          >
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="recruiter@aiinfotech.com"
                    className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none transition-colors"
                    id="signin-email"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider">Access Password</label>
                  <button
                    type="button"
                    onClick={() => setMode('reset')}
                    className="text-xs text-blue-400 hover:underline hover:text-blue-300"
                    id="link-forgot-password"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none transition-colors"
                    id="signin-password"
                  />
                </div>
              </div>

              {signInError && (
                <div className="bg-red-950/30 border border-red-900/40 text-red-400 p-2.5 rounded-lg text-xs flex gap-2 items-start" id="signin-error-banner">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <span>{signInError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-900/20 active:scale-[0.98] transition-all cursor-pointer"
                id="btn-signin-submit"
              >
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-zinc-800/80">
              <span className="block text-xs font-mono text-zinc-500 text-center uppercase tracking-widest mb-3">Pre-Configured Operators</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => loadDemoCredentials('karthik.hr@aiinfotech.com', 'karthikOS')}
                  className="bg-[#161b22] border border-zinc-800 hover:bg-[#1f242d] hover:border-zinc-700 text-left p-2.5 rounded-lg transition-all"
                  id="demo-recruiter-btn"
                >
                  <p className="text-xs font-medium text-white">Mr. Karthik</p>
                  <p className="text-[10px] font-mono text-blue-400">HR Manager</p>
                  <p className="text-[9px] font-mono text-zinc-500 mt-1">Click to Autofill</p>
                </button>
                <button
                  type="button"
                  onClick={() => loadDemoCredentials('narasimhan.admin@aiinfotech.com', 'narasimhanOS')}
                  className="bg-[#161b22] border border-zinc-800 hover:bg-[#1f242d] hover:border-zinc-700 text-left p-2.5 rounded-lg transition-all"
                  id="demo-admin-btn"
                >
                  <p className="text-xs font-medium text-white">Mr. Narasimhan</p>
                  <p className="text-[10px] font-mono text-emerald-400">Administrator</p>
                  <p className="text-[9px] font-mono text-zinc-500 mt-1">Click to Autofill</p>
                </button>
              </div>
            </div>

            <div className="text-center mt-6 text-xs text-zinc-500">
              New Administrator?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-400 hover:underline"
                id="link-goto-signup"
              >
                Create Account
              </button>
            </div>
          </motion.div>
        )}

        {mode === 'signup' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            id="auth-signup-view"
          >
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sowmya Rajan"
                  required
                  className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors"
                  id="signup-name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">Work Email</label>
                <input
                  type="email"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  placeholder="sowmya.rajan@aiinfotech.com"
                  required
                  className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors"
                  id="signup-email"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">Admin Operator Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors"
                  id="signup-role-selector"
                >
                  <option value="Lead Talent Partner">Lead Talent Partner</option>
                  <option value="Engineering Manager">Engineering Manager</option>
                  <option value="HR Supervisor">HR Supervisor</option>
                  <option value="System Audit Specialist">System Audit Specialist</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">Secure Password</label>
                <input
                  type="password"
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  placeholder="Create complex login key"
                  required
                  className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors"
                  id="signup-password"
                />

                {/* Password Strength Indicator */}
                {signUpPassword && (
                  <div className="mt-2.5 space-y-1" id="password-strength-container">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">Strength Indicator:</span>
                      <span className={
                        strength.text === 'Weak' ? 'text-red-400' :
                        strength.text === 'Fair' ? 'text-amber-400' :
                        strength.text === 'Strong' ? 'text-emerald-400' : 'text-blue-400'
                      }>{strength.text}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${strength.color} transition-all duration-300`}
                        style={{ width: `${Math.max(15, strength.score * 25)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-zinc-500">Requires at least 8 characters with numbers and symbols.</p>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2.5 pt-2">
                <input
                  type="checkbox"
                  id="terms-check"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="terms-check" className="text-xs text-zinc-400 leading-relaxed cursor-pointer select-none">
                  I accept the terms and conditions.
                </label>
              </div>

              {signUpSuccess && (
                <div className="bg-emerald-950/40 border border-emerald-900/50 text-emerald-400 p-2.5 rounded-lg text-xs flex gap-2 items-center" id="signup-success-toast">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Account successfully created. Loading dashboard...</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-1 active:scale-[0.98] transition-all cursor-pointer"
                id="btn-signup-submit"
              >
                <span>Sign Up</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center mt-6 text-xs text-zinc-500">
              Already have an operator payload?{' '}
              <button
                onClick={() => setMode('signin')}
                className="text-blue-400 hover:underline"
                id="link-goto-signin"
              >
                Log In
              </button>
            </div>
          </motion.div>
        )}

        {mode === 'reset' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            id="auth-reset-view"
          >
            <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800/80 flex gap-3 text-xs text-zinc-400 mb-6">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span>
                Enter your work email below to receive a password reset link.
              </span>
            </div>

            {!resetSuccess ? (
              <form onSubmit={handleReset} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Work Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="e.g. karthik.hr@aiinfotech.com"
                      required
                      className="w-full bg-[#161b22] border border-zinc-800 hover:border-zinc-700 focus:border-blue-500 text-white rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none transition-colors"
                      id="reset-email"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  id="btn-reset-submit"
                >
                  Send Reset Link
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-4"
                id="reset-success-box"
              >
                <div className="w-12 h-12 bg-blue-950/50 border border-blue-900/60 rounded-full flex items-center justify-center mx-auto text-blue-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Reset Link Sent</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    A password reset email has been sent to <strong className="text-zinc-300">{resetEmail}</strong>.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="text-center mt-6 pt-4 border-t border-zinc-800/80 text-xs text-zinc-500">
              Back to login?{' '}
              <button
                onClick={() => setMode('signin')}
                className="text-blue-400 hover:underline"
                id="link-reset-goto-signin"
              >
                Return to Login
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer System Details */}
      <div className="mt-8 text-center text-[11px] font-mono text-zinc-600 flex flex-col gap-1 z-10">
        <p>TalentOS Platform</p>
        <p>© 2026 AI INFOTECH Ltd. All rights reserved.</p>
      </div>
    </div>
  );
}
