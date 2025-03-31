
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import Phone from '@/components/ui/Phone';
import Mail from '@/components/ui/Mail';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(10, { message: "Valid phone number is required" }),
  subject: z.string().min(1, { message: "Subject is required" }),
  message: z.string().min(10, { message: "Message should be at least 10 characters" }),
});

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log(values);
      setSubmitting(false);
      toast({
        title: "Message Sent",
        description: "Thank you for your message. We'll get back to you soon!",
      });
      form.reset();
    }, 1500);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-pink text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We'd love to hear from you! Reach out with any questions, feedback, 
            or to schedule a visit to our school.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-display text-preschool-blue mb-6">
                    Get In Touch
                  </h2>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter your name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="Your email address" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="Your contact number" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="admission">Admission Inquiry</SelectItem>
                                  <SelectItem value="feedback">Feedback</SelectItem>
                                  <SelectItem value="suggestion">Suggestion</SelectItem>
                                  <SelectItem value="complaint">Complaint</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Please describe your query or message" 
                                className="resize-none min-h-[150px]" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full btn-primary"
                        disabled={submitting}
                      >
                        {submitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
            
            <div>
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
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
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
    </div>
  );
};

export default Contact;
