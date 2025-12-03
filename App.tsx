
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EmailInput from './components/EmailInput';
import GenerationOptions from './components/GenerationOptions';
import EmailList from './components/EmailList';
import { generateGmailVariations } from './utils/emailGenerator';
import { GeneratedEmail } from './types';

const App: React.FC = () => {
  const [baseEmail, setBaseEmail] = useState<string>('');
  const [selectedCount, setSelectedCount] = useState<number>(50);
  const [generatedEmails, setGeneratedEmails] = useState<GeneratedEmail[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateVariations = useCallback((email: string) => {
    setIsLoading(true);
    // Simulate API call or heavy computation
    setTimeout(() => {
      const variations = generateGmailVariations(email, selectedCount);
      setGeneratedEmails(variations);
      setIsLoading(false);
    }, 500); // Small delay for UX
  }, [selectedCount]);

  const handleCopyEmail = useCallback(async (id: string) => {
    const emailToCopy = generatedEmails.find((email) => email.id === id);
    if (emailToCopy && emailToCopy.copyCount < 2) {
      try {
        await navigator.clipboard.writeText(emailToCopy.address);
        setGeneratedEmails((prevEmails) =>
          prevEmails.map((email) =>
            email.id === id ? { ...email, copyCount: email.copyCount + 1 } : email
          )
        );
      } catch (err) {
        console.error('Failed to copy email: ', err);
        alert('Failed to copy email. Please try again.');
      }
    }
  }, [generatedEmails]);

  const handleDownloadAll = useCallback(() => {
    if (generatedEmails.length === 0) {
      alert('No emails to download!');
      return;
    }

    const emailText = generatedEmails.map((email) => email.address).join('\n');
    const blob = new Blob([emailText], { type: 'text/plain;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `gmail-variations-${baseEmail.split('@')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  }, [generatedEmails, baseEmail]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 pt-8 md:pt-12">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-blue-700 dark:text-blue-400">
          Gmail Variation Generator
        </h1>

        <EmailInput
          onGenerate={handleGenerateVariations}
          baseEmail={baseEmail}
          setBaseEmail={setBaseEmail}
        />

        <GenerationOptions
          selectedCount={selectedCount}
          onSelectCount={setSelectedCount}
          isLoading={isLoading}
        />

        <EmailList
          emails={generatedEmails}
          onCopyEmail={handleCopyEmail}
          onDownloadAll={handleDownloadAll}
        />
      </main>
      <Footer />
    </div>
  );
};

export default App;
