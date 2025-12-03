
import React from 'react';
import { GeneratedEmail } from '../types';
import Icon from './Icon';

interface EmailListProps {
  emails: GeneratedEmail[];
  onCopyEmail: (id: string) => void;
  onDownloadAll: () => void;
}

const EmailList: React.FC<EmailListProps> = ({ emails, onCopyEmail, onDownloadAll }) => {
  const handleCopyClick = (id: string) => {
    onCopyEmail(id);
  };

  const hasEmails = emails.length > 0;

  return (
    <div className="w-full max-w-xl mx-auto px-4 mt-8">
      {hasEmails && (
        <div className="flex justify-between items-center mb-4 sticky top-16 bg-gray-100 dark:bg-gray-900 pt-4 pb-2 z-10 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Generated Emails ({emails.length})</h2>
          <button
            onClick={onDownloadAll}
            className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transition duration-150 ease-in-out text-sm"
          >
            <Icon name="download" className="w-4 h-4 mr-2" />
            Download All
          </button>
        </div>
      )}

      <ul className="grid grid-cols-1 gap-3">
        {emails.map((email) => (
          <li
            key={email.id}
            className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 break-words"
          >
            <span className="text-gray-800 dark:text-gray-200 text-sm md:text-base pr-2 flex-grow min-w-0">
              {email.address}
            </span>
            <button
              onClick={() => handleCopyClick(email.id)}
              disabled={email.copyCount >= 2}
              className={`
                flex items-center px-3 py-1.5 ml-2 rounded-md font-medium text-sm transition duration-150 ease-in-out
                ${email.copyCount < 2
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400 cursor-not-allowed'
                }
                focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900
              `}
              title={email.copyCount < 2 ? "Copy to clipboard" : "Already copied twice"}
            >
              <Icon name="clipboard" className="w-4 h-4 mr-1 sm:mr-0 md:mr-1" />
              <span className="hidden sm:inline">Copy {email.copyCount > 0 && `(${email.copyCount}/2)`}</span>
            </button>
          </li>
        ))}
      </ul>

      {!hasEmails && (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-12 text-lg">
          No emails generated yet. Enter a Gmail address and click "Generate"!
        </p>
      )}
    </div>
  );
};

export default EmailList;
