import React from 'react';
import { Gamepad2 } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="bg-black/90 border-b border-red-600/30 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('explorar')}>
            <Gamepad2 className="text-red-600 w-8 h-8" />
            <span className="text-white text-xl font-bold tracking-wider">
              GAME<span className="text-red-600">VAULT</span>
            </span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => setActiveTab('explorar')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'explorar' ? 'text-red-500 bg-red-950/30' : 'text-gray-300 hover:text-white'}`}
              >
                Explorar
              </button>
              <button 
                onClick={() => setActiveTab('favoritos')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'favoritos' ? 'text-red-500 bg-red-950/30' : 'text-gray-300 hover:text-white'}`}
              >
                Favoritos
              </button>
              <button 
                onClick={() => setActiveTab('wishlist')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'wishlist' ? 'text-red-500 bg-red-950/30' : 'text-gray-300 hover:text-white'}`}
              >
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
