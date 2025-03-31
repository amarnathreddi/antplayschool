
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('cookieConsent');
    if (!hasConsented) {
      // Show after a slight delay for better UX
      const timer = setTimeout(() => {
        setShowConsent(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg z-50 border-t-2 border-preschool-blue">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-gray-700">
            <p>
              We use cookies to improve your experience on our website. By browsing this website, 
              you agree to our use of cookies.
            </p>
          </div>
          <div className="flex space-x-4">
            <Button 
              variant="outline"
              onClick={() => setShowConsent(false)}
              className="border-gray-300"
            >
              Decline
            </Button>
            <Button 
              onClick={handleAccept}
              className="bg-preschool-blue hover:bg-blue-600"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
