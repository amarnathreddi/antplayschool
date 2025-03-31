
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlayCircle, BookOpen, Palette, Music, Users, Brain } from 'lucide-react';

const Programs = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-green text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">Our Programs</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover our comprehensive curriculum designed to nurture young minds 
            through play, exploration, and guided learning.
          </p>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Age-Appropriate Learning
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Ant Play School, we offer programs tailored to different age groups, 
              ensuring that each child receives education appropriate for their developmental stage.
            </p>
          </div>
          
          <Tabs defaultValue="toddlers" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto">
              <TabsTrigger value="toddlers" className="py-3 text-lg font-display">Toddlers (1.5-2.5 years)</TabsTrigger>
              <TabsTrigger value="preschool" className="py-3 text-lg font-display">Preschool (2.5-4 years)</TabsTrigger>
              <TabsTrigger value="kindergarten" className="py-3 text-lg font-display">Kindergarten (4-6 years)</TabsTrigger>
            </TabsList>
            
            <TabsContent value="toddlers" className="mt-6 p-6 border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-display text-preschool-pink mb-4">Toddler Program</h3>
                  <p className="text-gray-600 mb-4">
                    Our toddler program focuses on developing basic motor skills, language development, 
                    and social interaction in a safe and nurturing environment.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-pink">•</span>
                      Sensory play and exploration
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-pink">•</span>
                      Basic language development activities
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-pink">•</span>
                      Motor skills development
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-pink">•</span>
                      Social interaction opportunities
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-pink">•</span>
                      Music and movement activities
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                  <PlayCircle size={120} className="text-preschool-pink opacity-30" />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="preschool" className="mt-6 p-6 border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-display text-preschool-blue mb-4">Preschool Program</h3>
                  <p className="text-gray-600 mb-4">
                    Our preschool program builds on the foundation of the toddler program, 
                    introducing structured learning while maintaining a play-based approach.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-blue">•</span>
                      Pre-literacy and numeracy skills
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-blue">•</span>
                      Creative arts and expression
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-blue">•</span>
                      Science and discovery activities
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-blue">•</span>
                      Social skills and emotional development
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-blue">•</span>
                      Physical education and outdoor play
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                  <BookOpen size={120} className="text-preschool-blue opacity-30" />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="kindergarten" className="mt-6 p-6 border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-display text-preschool-green mb-4">Kindergarten Program</h3>
                  <p className="text-gray-600 mb-4">
                    Our kindergarten program prepares children for primary school with a more 
                    structured approach while still maintaining the joy of learning through play.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-green">•</span>
                      Early reading and writing
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-green">•</span>
                      Mathematics and logical thinking
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-green">•</span>
                      Science and environmental awareness
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-green">•</span>
                      Social studies and cultural awareness
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2 text-preschool-green">•</span>
                      Self-reliance and independence skills
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                  <Brain size={120} className="text-preschool-green opacity-30" />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Curriculum Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              Our Curriculum Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our unique curriculum combines modern educational practices with traditional values, 
              creating a comprehensive learning experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-blue">
                  <BookOpen size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Concept-Based Learning</h3>
                <p className="text-gray-600">
                  We focus on helping children understand concepts rather than memorize facts, 
                  building a strong foundation for future learning.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-pink">
                  <Palette size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Creative Expression</h3>
                <p className="text-gray-600">
                  Through art, music, drama, and other creative activities, we encourage 
                  children to express themselves and develop their creative thinking.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-green">
                  <Users size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Social Development</h3>
                <p className="text-gray-600">
                  We create opportunities for children to interact with peers and adults, 
                  learning important social skills and emotional intelligence.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-yellow">
                  <Music size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Music & Movement</h3>
                <p className="text-gray-600">
                  Our program includes music and movement activities that enhance physical 
                  coordination, rhythm, and appreciation for the arts.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-purple">
                  <Brain size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Kaizen Learning</h3>
                <p className="text-gray-600">
                  Inspired by the Japanese philosophy of continuous improvement, we encourage 
                  children to learn from mistakes and constantly strive to do better.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="mb-4 text-preschool-orange">
                  <PlayCircle size={48} />
                </div>
                <h3 className="text-xl font-display mb-2">Play-Based Learning</h3>
                <p className="text-gray-600">
                  We believe that play is the natural way children learn. Our curriculum 
                  incorporates structured and unstructured play opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display text-preschool-blue mb-4">
              A Day at Ant Play School
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our daily schedule is designed to provide a balanced mix of activities 
              that support all aspects of child development.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="font-bold text-gray-700">Time</div>
                <div className="font-bold text-gray-700 col-span-3">Activity</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">8:30 - 9:00</div>
                <div className="col-span-3">
                  <span className="font-medium">Arrival & Free Play</span>
                  <p className="text-gray-600 text-sm">
                    Children arrive and engage in free play activities of their choice.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">9:00 - 9:30</div>
                <div className="col-span-3">
                  <span className="font-medium">Circle Time</span>
                  <p className="text-gray-600 text-sm">
                    Group activities including songs, stories, and discussions.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">9:30 - 10:30</div>
                <div className="col-span-3">
                  <span className="font-medium">Learning Centers</span>
                  <p className="text-gray-600 text-sm">
                    Children rotate through different learning centers focusing on literacy, 
                    numeracy, art, and science.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">10:30 - 11:00</div>
                <div className="col-span-3">
                  <span className="font-medium">Snack Time</span>
                  <p className="text-gray-600 text-sm">
                    Healthy snacks and social interaction.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">11:00 - 11:45</div>
                <div className="col-span-3">
                  <span className="font-medium">Outdoor Play</span>
                  <p className="text-gray-600 text-sm">
                    Physical activities and games in our outdoor playground.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">11:45 - 12:30</div>
                <div className="col-span-3">
                  <span className="font-medium">Lunch Time</span>
                  <p className="text-gray-600 text-sm">
                    Nutritious lunch and practicing table manners.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">12:30 - 2:00</div>
                <div className="col-span-3">
                  <span className="font-medium">Rest Time</span>
                  <p className="text-gray-600 text-sm">
                    Quiet time for napping or engaging in calm activities.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 border-b pb-4">
                <div className="text-preschool-blue font-medium">2:00 - 3:00</div>
                <div className="col-span-3">
                  <span className="font-medium">Theme-Based Activities</span>
                  <p className="text-gray-600 text-sm">
                    Activities related to the weekly theme, focusing on concepts and skills.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-preschool-blue font-medium">3:00 - 3:30</div>
                <div className="col-span-3">
                  <span className="font-medium">Closing Circle & Dismissal</span>
                  <p className="text-gray-600 text-sm">
                    Review of the day, preparation for dismissal, and goodbye songs.
                  </p>
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-6">
              * This is a sample schedule. Actual schedules may vary based on age group and program.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
