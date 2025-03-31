
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import Phone from '@/components/ui/Phone';
import Mail from '@/components/ui/Mail';

const ContactInfo = () => {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-display text-preschool-blue mb-6">
          Contact Information
        </h2>
        
        <div className="space-y-6">
          <div className="flex items-start">
            <span className="mr-3 text-preschool-blue">
              <MapPin size={24} />
            </span>
            <div>
              <p className="font-medium">Address</p>
              <address className="not-italic text-gray-600">
                ANT PLAY SCHOOL NEAR POWER OFFICE ROAD,BURNPET<br />
                Andhra Pradesh, NARASARAOPET, 522601
              </address>
            </div>
          </div>
          
          <div className="flex items-start">
            <span className="mr-3 text-preschool-green">
              <Phone size={24} />
            </span>
            <div>
              <p className="font-medium">Phone</p>
              <p className="text-gray-600">+91 9492766246</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <span className="mr-3 text-preschool-pink">
              <Mail size={24} />
            </span>
            <div>
              <p className="font-medium">Email</p>
              <p className="text-gray-600">antplayschool@gmail.com</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <span className="mr-3 text-preschool-yellow">
              <Clock size={24} />
            </span>
            <div>
              <p className="font-medium">Office Hours</p>
              <p className="text-gray-600">Monday to Saturday: 09:00 AM - 04:30 PM</p>
              <p className="text-gray-600">Sunday: Closed</p>
            </div>
          </div>
          
          <div>
            <p className="font-medium mb-2">Connect With Us</p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/antplayschool" target="_blank" rel="noopener noreferrer" className="text-preschool-blue hover:text-blue-700 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://www.instagram.com/antplayschool/" target="_blank" rel="noopener noreferrer" className="text-preschool-pink hover:text-pink-700 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://www.youtube.com/@ANTPLAYSCHOOL" target="_blank" rel="noopener noreferrer" className="text-preschool-red hover:text-red-700 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactInfo;
