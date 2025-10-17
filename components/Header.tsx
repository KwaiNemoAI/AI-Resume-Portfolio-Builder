
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';

interface HeaderProps {
  onPrint: () => void;
}

const Header: React.FC<HeaderProps> = ({ onPrint }) => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-10 no-print">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    R
                 </div>
                <h1 className="text-xl md:text-2xl font-bold text-white">
                    AI Resume & Portfolio Builder
                </h1>
            </div>
            <button
                onClick={onPrint}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
            >
                <DownloadIcon />
                <span className="hidden sm:inline">Download PDF</span>
            </button>
        </div>
    </header>
  );
};

export default Header;
