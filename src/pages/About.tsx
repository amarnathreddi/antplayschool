
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Book, Heart, Users, LucideIcon, Clock, Sparkles } from 'lucide-react';

interface ValueCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor: string;
  bgColor: string;
}

const ValueCard = ({ icon: Icon, title, description, iconColor, bgColor }: ValueCardProps) => (
  <Card className="card-hover">
    <CardContent className="p-6">
      <div className={`${bgColor} p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4`}>
        <Icon className={iconColor} size={32} />
      </div>
      <h3 className="text-xl font-display mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </CardContent>
  </Card>
);

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-blue text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">About Ant Play School</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Established in 2023, we are dedicated to providing a nurturing environment 
            where children can learn, play, and grow into confident individuals.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-display text-preschool-blue mb-4">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-6">
                To create a world where every child receives education that nurtures their unique 
                abilities and helps them become confident, compassionate, and curious individuals 
                ready to make a positive impact on the world.
              </p>
              <p className="text-lg text-gray-600">
                We envision a future where education bridges gaps, creates connections, and 
                empowers children to reach their full potential.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-display text-preschool-pink mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To bridge the gap in education by enhancing student-teacher and student-concept connections, 
                making learning more engaging and fostering self-growth through a curriculum built on modern 
                education practices, safety, and protection.
              </p>
              <p className="text-lg text-gray-600">
                We are committed to integrating values like self-care and continuous improvement through 
                Kaizen learning, inspired by our rich heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Founder's Message
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="md:w-1/3 order-2 md:order-1">
              <img 
                src="/lovable-uploads/2fa9c1e8-4fed-4ae5-b3c1-967d224a1984.png" 
                alt="Mr. P Ramalingeswara Rao" 
                className="rounded-lg shadow-lg mx-auto"
              />
              <div className="text-center mt-4">
                <h3 className="text-xl font-medium">Mr. P Ramalingeswara Rao</h3>
                <p className="text-gray-600">Founder & Director</p>
              </div>
            </div>
            
            <div className="md:w-2/3 order-1 md:order-2">
              <Card>
                <CardContent className="p-8">
                  <p className="text-gray-600 mb-4 text-lg italic">
                    "Dear Parents and Visitors,
                  </p>
                  <p className="text-gray-600 mb-4">
                    Welcome to Ant Play School, a place where we believe every child deserves the best start in life. 
                    Our school was founded in 2023 with a vision to create an educational environment that truly 
                    understands and nurtures each child's unique potential.
                  </p>
                  <p className="text-gray-600 mb-4">
                    My journey in education began with a simple observation: children learn best when they 
                    connect with their teachers and the concepts being taught. This connection is what makes 
                    learning meaningful and lasting. At Ant Play School, we've built a curriculum and environment 
                    that fosters these connections.
                  </p>
                  <p className="text-gray-600 mb-4">
                    We integrate modern educational practices with values inspired by our rich heritage. 
                    Our approach includes Kaizen learning – the philosophy of continuous improvement – and 
                    emphasis on self-care, helping children develop not just academically but holistically.
                  </p>
                  <p className="text-gray-600 mb-4">
                    I invite you to explore our school, meet our dedicated team, and discover the 
                    difference we can make in your child's life. Together, we can help them grow 
                    little by little into confident, compassionate, and capable individuals.
                  </p>
                  <p className="text-gray-600 font-medium">
                    Warm regards,<br />
                    P Ramalingeswara Rao<br />
                    Founder & Director
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Ant Play School, our values guide everything we do. They shape our curriculum, 
              our interactions, and the environment we create for your children.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ValueCard 
              icon={ShieldCheck}
              title="Safety First"
              description="We prioritize creating a safe and secure environment where children can explore and learn with confidence."
              iconColor="text-preschool-blue"
              bgColor="bg-preschool-blue/20"
            />
            
            <ValueCard 
              icon={Book}
              title="Quality Education"
              description="We are committed to providing high-quality education that builds strong foundations for lifelong learning."
              iconColor="text-preschool-green"
              bgColor="bg-preschool-green/20"
            />
            
            <ValueCard 
              icon={Heart}
              title="Nurturing Care"
              description="We believe in nurturing each child with care, respect, and attention to their individual needs."
              iconColor="text-preschool-pink"
              bgColor="bg-preschool-pink/20"
            />
            
            <ValueCard 
              icon={Users}
              title="Community Connection"
              description="We foster a sense of community among children, parents, and staff, creating a supportive extended family."
              iconColor="text-preschool-purple"
              bgColor="bg-preschool-purple/20"
            />
            
            <ValueCard 
              icon={Clock}
              title="Continuous Improvement"
              description="We embrace the Kaizen philosophy of continuous improvement in our teaching methods and school environment."
              iconColor="text-preschool-yellow"
              bgColor="bg-preschool-yellow/20"
            />
            
            <ValueCard 
              icon={Sparkles}
              title="Joyful Learning"
              description="We make learning a joyful experience, believing that children learn best when they're engaged and having fun."
              iconColor="text-preschool-orange"
              bgColor="bg-preschool-orange/20"
            />
          </div>
        </div>
      </section>

      {/* Our History Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Though we're young, we're on an exciting journey to transform early childhood education.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute h-full w-0.5 bg-preschool-blue left-6 md:left-1/2 transform md:-translate-x-1/2"></div>
              
              {/* 2023 - Founding */}
              <div className="relative mb-12">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="flex-1 md:text-right md:pr-8 order-2 md:order-1">
                    <h3 className="text-xl font-display text-preschool-blue">School Founding</h3>
                    <p className="text-gray-600">
                      Ant Play School was established by Mr. P Ramalingeswara Rao with a vision to 
                      bridge the gap in early childhood education.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 mb-4 md:mb-0">
                    <div className="w-12 h-12 bg-preschool-blue rounded-full flex items-center justify-center text-white z-10 relative">
                      2023
                    </div>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 hidden md:block"></div>
                </div>
              </div>
              
              {/* 2023 - First Students */}
              <div className="relative mb-12">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="flex-1 md:pr-8 order-2 md:order-1 hidden md:block"></div>
                  <div className="order-1 md:order-2 mb-4 md:mb-0">
                    <div className="w-12 h-12 bg-preschool-green rounded-full flex items-center justify-center text-white z-10 relative">
                      2023
                    </div>
                  </div>
                  <div className="flex-1 md:pl-8 order-3">
                    <h3 className="text-xl font-display text-preschool-green">First Students</h3>
                    <p className="text-gray-600">
                      We welcomed our first group of students and began implementing our unique 
                      curriculum focused on student-concept connections.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* 2024 - Curriculum Development */}
              <div className="relative mb-12">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="flex-1 md:text-right md:pr-8 order-2 md:order-1">
                    <h3 className="text-xl font-display text-preschool-pink">Curriculum Enhancement</h3>
                    <p className="text-gray-600">
                      Enhanced our curriculum with additional focus on self-growth and 
                      Kaizen learning methodologies.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 mb-4 md:mb-0">
                    <div className="w-12 h-12 bg-preschool-pink rounded-full flex items-center justify-center text-white z-10 relative">
                      2024
                    </div>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 hidden md:block"></div>
                </div>
              </div>
              
              {/* Present - Growing Community */}
              <div className="relative">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="flex-1 md:pr-8 order-2 md:order-1 hidden md:block"></div>
                  <div className="order-1 md:order-2 mb-4 md:mb-0">
                    <div className="w-12 h-12 bg-preschool-purple rounded-full flex items-center justify-center text-white z-10 relative">
                      Now
                    </div>
                  </div>
                  <div className="flex-1 md:pl-8 order-3">
                    <h3 className="text-xl font-display text-preschool-purple">Growing Community</h3>
                    <p className="text-gray-600">
                      Today, we're a growing community of learners, educators, and parents 
                      working together to provide the best start for our children.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
