import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, FileText, CheckCircle } from 'lucide-react';
import Phone from '@/components/ui/Phone';
import Mail from '@/components/ui/Mail';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  studentName: z.string().min(2, { message: "Student name is required" }),
  dob: z.string().min(1, { message: "Date of birth is required" }),
  gender: z.string().min(1, { message: "Gender is required" }),
  program: z.string().min(1, { message: "Program is required" }),
  parentName: z.string().min(2, { message: "Parent/guardian name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(10, { message: "Valid phone number is required" }),
  address: z.string().min(5, { message: "Address is required" }),
  additionalInfo: z.string().optional(),
});

const Admissions = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      dob: "",
      gender: "",
      program: "",
      parentName: "",
      email: "",
      phone: "",
      address: "",
      additionalInfo: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log(values);
      setSubmitting(false);
      toast({
        title: "Application Submitted",
        description: "Your admission application has been received. We'll contact you soon!",
      });
      form.reset();
    }, 1500);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-yellow text-gray-800 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">Admissions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join our vibrant learning community at Ant Play School. 
            Admissions for the new academic year are now open!
          </p>
        </div>
      </section>

      {/* Admissions Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="apply" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto mb-8">
              <TabsTrigger value="apply" className="py-3 text-lg">Apply Now</TabsTrigger>
              <TabsTrigger value="process" className="py-3 text-lg">Admission Process</TabsTrigger>
              <TabsTrigger value="fees" className="py-3 text-lg">Fee Structure</TabsTrigger>
            </TabsList>
            
            <TabsContent value="apply" className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Card>
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-display text-preschool-blue mb-6">
                        Admission Application Form
                      </h2>
                      
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="studentName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Student Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Full name of the student" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={form.control}
                              name="dob"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Date of Birth</FormLabel>
                                  <FormControl>
                                    <Input type="date" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="gender"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Gender</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select gender" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="male">Male</SelectItem>
                                      <SelectItem value="female">Female</SelectItem>
                                      <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={form.control}
                              name="program"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Program</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select program" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="toddler">Toddler Program (1.5-2.5 years)</SelectItem>
                                      <SelectItem value="preschool">Preschool Program (2.5-4 years)</SelectItem>
                                      <SelectItem value="kindergarten">Kindergarten Program (4-6 years)</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="parentName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Parent/Guardian Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Full name of parent/guardian" {...field} />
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
                          </div>
                          
                          <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Address</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Your complete address" 
                                    className="resize-none" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="additionalInfo"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Additional Information</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Any additional information you'd like to share" 
                                    className="resize-none" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormDescription>
                                  Please include any special requirements, allergies, or other relevant information.
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <Button 
                            type="submit" 
                            className="w-full btn-primary"
                            disabled={submitting}
                          >
                            {submitting ? "Submitting..." : "Submit Application"}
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
                      <p className="text-gray-600 mb-6">
                        For any queries regarding the admission process, please contact our admissions office:
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-blue">
                            <Phone size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Phone</p>
                            <p className="text-gray-600">+91 9876543210</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-blue">
                            <Mail size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Email</p>
                            <p className="text-gray-600">antplayschool@gmail.com</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-blue">
                            <Clock size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Office Hours</p>
                            <p className="text-gray-600">Monday to Friday: 9:00 AM - 4:00 PM</p>
                            <p className="text-gray-600">Saturday: 9:00 AM - 12:00 PM</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="mt-6">
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-display text-preschool-green mb-6">
                        Important Dates
                      </h2>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-green">
                            <Calendar size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Applications Open</p>
                            <p className="text-gray-600">January 15, 2024</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-green">
                            <Calendar size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Application Deadline</p>
                            <p className="text-gray-600">April 30, 2024</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <span className="mr-3 text-preschool-green">
                            <Calendar size={20} />
                          </span>
                          <div>
                            <p className="font-medium">Academic Year Begins</p>
                            <p className="text-gray-600">June 15, 2024</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="process" className="pt-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-display text-preschool-blue mb-6">
                    Admission Process
                  </h2>
                  
                  <div className="space-y-8">
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-blue text-white flex items-center justify-center font-bold text-lg">
                          1
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-blue mb-2">
                          Application Submission
                        </h3>
                        <p className="text-gray-600">
                          Complete and submit the admission application form online or in person 
                          at our school office. Ensure all required fields are filled and accurate.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-green text-white flex items-center justify-center font-bold text-lg">
                          2
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-green mb-2">
                          Document Verification
                        </h3>
                        <p className="text-gray-600">
                          Submit the necessary documents including birth certificate, previous 
                          school records (if applicable), and medical records.
                        </p>
                        <ul className="list-disc list-inside mt-2 text-gray-600">
                          <li>Child's birth certificate</li>
                          <li>Immunization records</li>
                          <li>Passport-sized photographs</li>
                          <li>Address proof</li>
                          <li>Previous school records (if transferring)</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-pink text-white flex items-center justify-center font-bold text-lg">
                          3
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-pink mb-2">
                          Interaction Session
                        </h3>
                        <p className="text-gray-600">
                          An informal interaction session will be scheduled with the child and 
                          parents to understand the child's interests, personality, and to 
                          answer any questions the parents might have.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-purple text-white flex items-center justify-center font-bold text-lg">
                          4
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-purple mb-2">
                          Admission Confirmation
                        </h3>
                        <p className="text-gray-600">
                          Based on availability and the interaction session, admissions will be 
                          confirmed. Parents will receive a confirmation letter along with the fee details.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-yellow text-gray-800 flex items-center justify-center font-bold text-lg">
                          5
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-yellow mb-2">
                          Fee Payment
                        </h3>
                        <p className="text-gray-600">
                          Complete the fee payment process as per the schedule provided to secure 
                          your child's admission.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-6">
                        <div className="w-12 h-12 rounded-full bg-preschool-orange text-white flex items-center justify-center font-bold text-lg">
                          6
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-display text-preschool-orange mb-2">
                          Orientation
                        </h3>
                        <p className="text-gray-600">
                          Attend the orientation program scheduled before the commencement of the 
                          academic year to familiarize yourself and your child with the school 
                          environment, policies, and faculty.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="fees" className="pt-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-display text-preschool-blue mb-6">
                    Fee Structure for Academic Year 2024-25
                  </h2>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-3 text-left">Program</th>
                          <th className="border p-3 text-left">Registration Fee</th>
                          <th className="border p-3 text-left">Term Fee (Quarterly)</th>
                          <th className="border p-3 text-left">Annual Fee</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-3 font-medium">Toddler Program (1.5-2.5 years)</td>
                          <td className="border p-3">₹5,000</td>
                          <td className="border p-3">₹12,000</td>
                          <td className="border p-3">₹10,000</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border p-3 font-medium">Preschool Program (2.5-4 years)</td>
                          <td className="border p-3">₹5,000</td>
                          <td className="border p-3">₹15,000</td>
                          <td className="border p-3">₹12,000</td>
                        </tr>
                        <tr>
                          <td className="border p-3 font-medium">Kindergarten Program (4-6 years)</td>
                          <td className="border p-3">₹5,000</td>
                          <td className="border p-3">₹18,000</td>
                          <td className="border p-3">₹15,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="mt-8 space-y-6">
                    <div>
                      <h3 className="text-xl font-display text-preschool-blue mb-2">
                        Fee Payment Schedule
                      </h3>
                      <ul className="list-disc list-inside text-gray-600">
                        <li>Registration Fee: At the time of admission (non-refundable)</li>
                        <li>Term 1 Fee: At the time of admission</li>
                        <li>Term 2 Fee: By September 15, 2024</li>
                        <li>Term 3 Fee: By December 15, 2024</li>
                        <li>Term 4 Fee: By March 15, 2025</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-display text-preschool-blue mb-2">
                        Additional Fees
                      </h3>
                      <ul className="list-disc list-inside text-gray-600">
                        <li>Uniform Fee: ₹3,000 (includes 2 sets of regular uniform and 1 set of sports uniform)</li>
                        <li>Books and Study Materials: ₹4,000</li>
                        <li>Transportation Fee: Varies based on distance (optional)</li>
                        <li>Extracurricular Activities: As per activity chosen (optional)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-display text-preschool-blue mb-2">
                        Payment Methods
                      </h3>
                      <p className="text-gray-600">
                        Fees can be paid through the following methods:
                      </p>
                      <ul className="list-disc list-inside text-gray-600">
                        <li>Online Transfer (NEFT/RTGS/IMPS)</li>
                        <li>Cheque/DD in favor of "Ant Play School"</li>
                        <li>Credit/Debit Card (at school office only)</li>
                        <li>Cash (at school office only)</li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <h3 className="text-xl font-display text-preschool-red mb-2">
                        Important Notes
                      </h3>
                      <ul className="list-disc list-inside text-gray-600">
                        <li>Late payment will attract a penalty of ₹100 per day.</li>
                        <li>Fees once paid are non-refundable and non-transferable.</li>
                        <li>The school reserves the right to revise the fee structure.</li>
                        <li>Sibling discount of 10% on term fees is available for the second child.</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
