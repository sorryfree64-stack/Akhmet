
import React, { useState, useCallback } from 'react';
import { generatePoemForAunt } from '../services/geminiService';

const PoemGenerator: React.FC = () => {
  const [poem, setPoem] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePoem = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setPoem('');
    try {
      const generatedPoem = await generatePoemForAunt();
      setPoem(generatedPoem);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <section className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg p-6 my-8 text-center">
      <h2 className="text-2xl font-bold text-rose-600 mb-4">یک هدیه ویژه برای شما</h2>
      <p className="text-gray-600 mb-6">
        این دکمه را فشار دهید تا هوش مصنوعی یک شعر اختصاصی برای تولد شما بسراید!
      </p>
      <button
        onClick={handleGeneratePoem}
        disabled={isLoading}
        className="bg-rose-500 text-white font-bold py-3 px-6 rounded-full hover:bg-rose-600 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
      >
        {isLoading ? 'در حال سرودن شعر...' : 'برایم یک شعر بساز'}
      </button>

      {isLoading && (
        <div className="mt-6 flex justify-center items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
        </div>
      )}

      {error && <p className="mt-6 text-red-500">{error}</p>}
      
      {poem && (
        <div className="mt-6 p-4 bg-rose-50 rounded-lg border-r-4 border-rose-400 text-right">
          <p className="whitespace-pre-wrap leading-loose text-gray-700">{poem}</p>
        </div>
      )}
    </section>
  );
};

export default PoemGenerator;
