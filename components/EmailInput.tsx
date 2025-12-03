
import React, { useState } from 'react';

interface EmailInputProps {
  onGenerate: (email: string) => void;
  baseEmail: string;
  setBaseEmail: (email: string) => void;
}

const EmailInput: React.FC<EmailInputProps> = ({ onGenerate, baseEmail, setBaseEmail }) => {
  const [error, setError] = useState<string>('');

  const validateEmail = (email: string): boolean => {
    // Basic Gmail validation: must end with @gmail.com
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    return gmailRegex.test(email);
  };

  const handleGenerateClick = () => {
    if (!baseEmail.trim()) {
      setError('Email address cannot be empty.');
      return;
    }
    if (!validateEmail(baseEmail)) {
      setError('Please enter a valid Gmail address (e.g., example@gmail.com).');
      return;
    }
    setError('');
    onGenerate(baseEmail);
  };

  return (
    <div className="mb-6 w-full max-w-xl mx-auto px-4">
      <label htmlFor="base-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Enter Base Gmail Address
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          id="base-email"
          value={baseEmail}
          onChange={(e) => {
            setBaseEmail(e.target.value);
            setError(''); // Clear error on change
          }}
          placeholder="yourname@gmail.com"
          className="flex-grow p-3 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400"
          aria-describedby="email-error"
        />
        <button
          onClick={handleGenerateClick}
          className="whitespace-nowrap px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition duration-150 ease-in-out"
        >
          Generate
        </button>
      </div>
      {error && (
        <p id="email-error" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default EmailInput;
