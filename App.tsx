
import React, { useState } from 'react';
import Lamp from './components/Lamp';
import LoginForm from './components/LoginForm';

const App: React.FC = () => {
  const [isLightOn, setIsLightOn] = useState(true);

  const toggleLight = () => {
    setIsLightOn(prev => !prev);
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center transition-colors duration-700 ease-in-out ${isLightOn ? 'bg-[#18181b]' : 'bg-[#09090b]'}`}>
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 p-8">
        
        {/* Lamp Section */}
        <div className="flex-1 flex justify-center items-center h-[450px] relative">
          <Lamp isOn={isLightOn} onToggle={toggleLight} />
        </div>

        {/* Form Section */}
        <div className="flex-1 w-full max-w-md z-20">
          <LoginForm isLightOn={isLightOn} />
          
          <p className={`mt-8 text-center text-sm transition-opacity duration-500 ${isLightOn ? 'opacity-60 text-amber-100' : 'opacity-20 text-gray-500'}`}>
            Pull the "rassi" to wake up the lamp!
          </p>
        </div>

      </div>

      {/* Ambient background glow */}
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-1000 ${isLightOn ? 'opacity-10' : 'opacity-0'}`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-amber-500 blur-[150px] rounded-full"></div>
      </div>
    </div>
  );
};

export default App;
