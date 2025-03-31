
import React from 'react';

const LocationMap = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
            Our Location
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Visit us to explore our campus and learn more about our programs.
          </p>
        </div>
        
        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.8087744662657!2d80.04983917596169!3d16.236310433813795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a88b40a6d8b91%3A0x3d64c055b1d0c2e5!2sNarasaraopet%2C%20Andhra%20Pradesh%20522601!5e0!3m2!1sen!2sin!4v1689557372650!5m2!1sen!2sin" 
            width="100%" 
            height="450" 
            style={{ border: 0 }}
            allowFullScreen 
            loading="lazy"
            title="School Location Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
