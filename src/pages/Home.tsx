
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Users, BookOpen, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative">
        <div className="h-[500px] relative overflow-hidden">
          <img 
            src="/lovable-uploads/485824c7-f8e0-4f37-bded-7c2663ceff47.png" 
            alt="Ant Play School Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <h1 className="text-4xl md:text-6xl font-display mb-4 animate-bounce-slow">
                Welcome to Ant Play School
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                Where learning is fun and children grow little by little
              </p>
              <Link to="/admissions">
                <Button className="btn-primary text-lg">Admissions Open Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Ant Play School, we bridge the gap in education by enhancing student-teacher and 
              student-concept connections, making learning more engaging while fostering self-growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-hover">
              <CardContent className="p-6 text-center">
                <div className="bg-preschool-pink/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-preschool-pink" size={32} />
                </div>
                <h3 className="text-xl font-display mb-2">Modern Education</h3>
                <p className="text-gray-600">
                  Our curriculum is built on modern education practices that make learning engaging and effective.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6 text-center">
                <div className="bg-preschool-green/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Check className="text-preschool-green" size={32} />
                </div>
                <h3 className="text-xl font-display mb-2">Safe Environment</h3>
                <p className="text-gray-600">
                  Safety is our priority, ensuring your child learns in a secure and nurturing environment.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6 text-center">
                <div className="bg-preschool-yellow/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="text-preschool-yellow" size={32} />
                </div>
                <h3 className="text-xl font-display mb-2">Student-Teacher Connection</h3>
                <p className="text-gray-600">
                  We foster meaningful connections between students and teachers for personalized learning.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6 text-center">
                <div className="bg-preschool-purple/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-preschool-purple" size={32} />
                </div>
                <h3 className="text-xl font-display mb-2">Holistic Development</h3>
                <p className="text-gray-600">
                  Our approach integrates values like self-care and continuous improvement through Kaizen learning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Founder */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <img 
                src="/lovable-uploads/2fa9c1e8-4fed-4ae5-b3c1-967d224a1984.png" 
                alt="Mr. P Ramalingeswara Rao - Founder & Director" 
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
                From Our Founder
              </h2>
              <h3 className="text-xl font-medium text-gray-700 mb-2">
                Mr. P Ramalingeswara Rao
              </h3>
              <p className="text-gray-500 mb-4">Founder & Director</p>
              <p className="text-lg text-gray-600 mb-4">
                "Our preschool was founded in 2023 with a vision to bridge the gap in early education. 
                I believe that every child has unlimited potential, and our role is to provide the right 
                environment where this potential can flourish. At Ant Play School, we've created a space 
                where learning is joyful, and children develop not just academically but socially and emotionally as well."
              </p>
              <Link to="/about">
                <Button variant="outline" className="border-preschool-blue text-preschool-blue hover:bg-preschool-blue hover:text-white">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-preschool-pink text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display mb-4">
            Join Our Growing Family
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Give your child the gift of quality education in a nurturing environment. 
            Admissions for the new session are now open!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/admissions">
              <Button className="btn-accent">Apply Now</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-preschool-pink">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-12 text-center">
            What Parents Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-preschool-blue rounded-full flex items-center justify-center text-white font-bold">
                    RK
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium">Ramesh Kumar</h3>
                    <p className="text-sm text-gray-500">Parent</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  "My daughter loves going to Ant Play School. The teachers are caring and the 
                  activities are so engaging. I've seen tremendous growth in her confidence and learning."
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-preschool-green rounded-full flex items-center justify-center text-white font-bold">
                    SJ
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium">Sunita Joshi</h3>
                    <p className="text-sm text-gray-500">Parent</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  "The holistic approach to education at Ant Play School is impressive. My son is not 
                  only learning academics but also important life skills and values."
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-preschool-purple rounded-full flex items-center justify-center text-white font-bold">
                    AP
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium">Anand Patel</h3>
                    <p className="text-sm text-gray-500">Parent</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  "The safety measures and the nurturing environment at Ant Play School give us peace of mind. 
                  The teachers communicate regularly about our child's progress."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
