
import React from 'react';

const App: React.FC = () => {
  return (
    <main className="bg-slate-100 dark:bg-gray-900 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl h-[90vh] min-h-[700px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden ring-1 ring-gray-200 dark:ring-gray-700 transition-all duration-300">
        <div className="h-12 bg-gray-50 dark:bg-gray-700 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-600">
            <div className="flex items-center space-x-2">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                Dify Chatbot
            </div>
             <div className="w-12"></div>
        </div>
        <iframe
          src="https://udify.app/chatbot/vpPrQFwxV296S51D"
          className="w-full h-[calc(100%-3rem)] border-0"
          allow="microphone"
          title="Dify Chatbot"
        ></iframe>
      </div>
    </main>
  );
};

export default App;
