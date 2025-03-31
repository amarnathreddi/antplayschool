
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  childName: z.string().min(2, { message: "Child's name is required" }),
  childAge: z.string().min(1, { message: "Child's age is required" }),
  parentName: z.string().min(2, { message: "Parent's name is required" }),
  email: z.string().email({ message: "Valid email address is required" }),
  phone: z.string().min(10, { message: "Valid phone number is required" }),
  address: z.string().min(5, { message: "Address is required" }),
  programInterest: z.string().min(1, { message: "Please select a program" }),
  additionalInfo: z.string().optional(),
});

const steps = [
  {
    id: 1,
    title: "Submit Application",
    description: "Fill out the online application form with all required information about your child.",
    icon: <FileText className="w-10 h-10 text-preschool-blue" />,
  },
  {
    id: 2,
    title: "Schedule a Visit",
    description: "Arrange a visit to our school to tour the facilities and meet our staff.",
    icon: <Calendar className="w-10 h-10 text-preschool-pink" />,
  },
  {
    id: 3,
    title: "Assessment",
    description: "A brief, age-appropriate interaction with your child to understand their development level.",
    icon: <Clock className="w-10 h-10 text-preschool-green" />,
  },
  {
    id: 4,
    title: "Confirmation",
    description: "Receive admission confirmation and complete the enrollment formalities.",
    icon: <CheckCircle className="w-10 h-10 text-preschool-yellow" />,
  },
];

const AdmissionsForm = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      childName: "",
      childAge: "",
      parentName: "",
      email: "",
      phone: "",
      address: "",
      programInterest: "",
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
        description: "We've received your application and will contact you shortly.",
      });
      form.reset();
    }, 1500);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-display text-preschool-blue mb-6">
          Application Form
        </h2>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="childName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Child's Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter child's name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="childAge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Child's Age</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 3 years 4 months" {...field} />
                    </FormControl>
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
                      <Input placeholder="Enter parent/guardian name" {...field} />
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
                name="programInterest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Program of Interest</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select program" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="playgroup">Playgroup (1.5 - 2.5 years)</SelectItem>
                        <SelectItem value="nursery">Nursery (2.5 - 3.5 years)</SelectItem>
                        <SelectItem value="lkg">LKG (3.5 - 4.5 years)</SelectItem>
                        <SelectItem value="ukg">UKG (4.5 - 5.5 years)</SelectItem>
                      </SelectContent>
                    </Select>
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
                  <FormLabel>Residential Address</FormLabel>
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
                  <FormLabel>Additional Information (Optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Any specific information about your child that we should know" 
                      className="resize-none"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="terms"
                className="h-4 w-4 rounded border-gray-300 text-preschool-blue focus:ring-preschool-blue"
              />
              <label htmlFor="terms" className="text-sm text-gray-500">
                I agree to the <a href="#" className="text-preschool-blue hover:underline">terms and conditions</a>
                and <a href="#" className="text-preschool-blue hover:underline">privacy policy</a>.
              </label>
            </div>
            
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
  );
};

const Admissions = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-green text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">Admissions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join our vibrant community where children learn, grow, and thrive in a 
            safe and stimulating environment.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Admission Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our simple four-step process to enroll your child at Ant Play School
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.id} className="bg-gray-50 p-6 rounded-lg shadow-sm text-center">
                <div className="flex justify-center mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-display text-preschool-blue mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs for Admissions Form and Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="form" className="space-y-8">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="form">Application Form</TabsTrigger>
                <TabsTrigger value="requirements">Requirements</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="form" className="max-w-4xl mx-auto">
              <AdmissionsForm />
            </TabsContent>
            
            <TabsContent value="requirements" className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-display text-preschool-blue mb-6">
                    Required Documents
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium text-preschool-blue mb-2">
                        Documentation
                      </h3>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>Completed application form</li>
                        <li>Child's birth certificate (original and photocopy)</li>
                        <li>Child's immunization record</li>
                        <li>4 passport-sized photographs of the child</li>
                        <li>Parents'/Guardian's ID proof (Aadhar Card/PAN Card)</li>
                        <li>Proof of residence</li>
                        <li>Previous school records (if applicable)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium text-preschool-pink mb-2">
                        Age Requirements
                      </h3>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>Playgroup: 1.5 - 2.5 years</li>
                        <li>Nursery: 2.5 - 3.5 years</li>
                        <li>LKG: 3.5 - 4.5 years</li>
                        <li>UKG: 4.5 - 5.5 years</li>
                        <li>Age is calculated as of 31st May of the admission year</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium text-preschool-green mb-2">
                        Get In Touch
                      </h3>
                      <p className="text-gray-700 mb-4">
                        For any queries regarding the admission process, please contact us:
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center">
                          <Phone size={20} className="text-preschool-blue mr-2" />
                          <span>+91 9492766246</span>
                        </div>
                        <div className="flex items-center">
                          <Mail size={20} className="text-preschool-pink mr-2" />
                          <span>antplayschool@gmail.com</span>
                        </div>
                      </div>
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
