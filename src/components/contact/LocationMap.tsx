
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
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.5033607838364!2d80.05082392335814!3d16.242568836654725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDE0JzMzLjIiTiA4MMKwMDMnMTAuOSJF!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin" 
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
