
import React from 'react';

interface GenerationOptionsProps {
  selectedCount: number;
  onSelectCount: (count: number) => void;
  isLoading: boolean;
}

const options = [50, 100, 200];

const GenerationOptions: React.FC<GenerationOptionsProps> = ({ selectedCount, onSelectCount, isLoading }) => {
  return (
    <div className="mb-8 w-full max-w-xl mx-auto px-4">
      <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3 text-center">
        Select Number of Variations
      </h3>
      <div className="flex justify-center gap-4 flex-wrap">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelectCount(option)}
            disabled={isLoading}
            className={`
              px-6 py-3 rounded-md font-semibold text-lg shadow-md transition duration-150 ease-in-out
              ${selectedCount === option
                ? 'bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900'
                : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
              }
              ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenerationOptions;
