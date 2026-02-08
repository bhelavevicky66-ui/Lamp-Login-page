
import React from 'react';

interface LoginFormProps {
  isLightOn: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ isLightOn }) => {
  return (
    <div className={`
      relative p-12 rounded-[2.5rem] bg-[#212124] transition-all duration-700
      border border-transparent backdrop-blur-sm
      ${isLightOn 
        ? 'shadow-[0_0_50px_rgba(251,191,36,0.15)] border-amber-500/10' 
        : 'shadow-none border-white/5'}
    `}>
      <div className="mb-12">
        <h1 className={`
          text-4xl font-extrabold mb-3 text-center transition-all duration-700
          ${isLightOn ? 'text-white translate-y-0' : 'text-gray-600 translate-y-2'}
        `}>
          Welcome Back
        </h1>
        <p className={`text-center transition-all duration-700 ${isLightOn ? 'text-amber-200/50' : 'text-gray-700'}`}>
          Please enter your details
        </p>
      </div>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className={`block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 transition-colors ${isLightOn ? 'text-amber-500/70' : 'text-gray-700'}`}>
            Identification
          </label>
          <input 
            type="text" 
            placeholder="Username or Email"
            disabled={!isLightOn}
            className={`
              w-full px-5 py-4 rounded-2xl bg-[#1a1a1d] border border-white/5 text-white placeholder-gray-600 
              focus:outline-none focus:border-amber-500/30 focus:bg-[#1f1f22] transition-all
              ${!isLightOn && 'cursor-not-allowed opacity-50'}
            `}
          />
        </div>

        <div>
          <label className={`block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 transition-colors ${isLightOn ? 'text-amber-500/70' : 'text-gray-700'}`}>
            Security Key
          </label>
          <input 
            type="password" 
            placeholder="••••••••"
            disabled={!isLightOn}
            className={`
              w-full px-5 py-4 rounded-2xl bg-[#1a1a1d] border border-white/5 text-white placeholder-gray-600 
              focus:outline-none focus:border-amber-500/30 focus:bg-[#1f1f22] transition-all
              ${!isLightOn && 'cursor-not-allowed opacity-50'}
            `}
          />
        </div>

        <button 
          disabled={!isLightOn}
          className={`
            w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all transform active:scale-95
            ${isLightOn 
              ? 'bg-amber-500 hover:bg-amber-400 text-amber-950 shadow-[0_10px_30px_rgba(245,158,11,0.3)]' 
              : 'bg-gray-800 text-gray-700 cursor-not-allowed'}
          `}>
          Authorize Access
        </button>

        <div className="flex items-center justify-between mt-8 px-2">
           <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="accent-amber-500" disabled={!isLightOn} />
              <label htmlFor="remember" className={`text-xs ${isLightOn ? 'text-gray-400' : 'text-gray-700'}`}>Remember me</label>
           </div>
          <a href="#" className={`text-xs font-bold transition-colors ${isLightOn ? 'text-amber-500/60 hover:text-amber-400' : 'text-gray-800'}`}>
            Help?
          </a>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
