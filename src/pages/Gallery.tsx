import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Image, Play, Calendar } from 'lucide-react';
import BookOpen from '@/components/ui/BookOpen';

// Sample data - would be replaced with actual content
const photos = [
  { id: 1, title: 'Art Class', description: 'Children expressing creativity through painting', url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Outdoor Play', description: 'Fun time at our playground', url: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Learning Time', description: 'Interactive learning session', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Music Class', description: 'Children enjoying music activities', url: 'https://images.unsplash.com/photo-1445633629932-0029acc44e88?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Story Time', description: 'Engaging storytelling session', url: 'https://images.unsplash.com/photo-1549737221-bef65e2604a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'Snack Time', description: 'Healthy snacks and social interaction', url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
];

const videos = [
  { id: 1, title: 'Annual Day Celebration', description: 'Highlights from our annual day event', thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 2, title: 'Science Experiment Day', description: 'Fun science experiments with our students', thumbnail: 'https://images.unsplash.com/photo-1581824043583-6904b080a19c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

const events = [
  { id: 1, title: 'Annual Sports Day', date: 'March 15, 2024', description: 'A day filled with fun sports activities and competitions', image: 'https://images.unsplash.com/photo-1586401954068-13f6d36f5b74?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Parents Teacher Meeting', date: 'April 10, 2024', description: 'Opportunity for parents to discuss their child\'s progress', image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Color Day Celebration', date: 'May 5, 2024', description: 'A vibrant day celebrating colors and their significance', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
];

const blogs = [
  { id: 1, title: 'The Importance of Play in Early Education', author: 'Ms. Priya', date: 'February 20, 2024', excerpt: 'Discover why play is crucial for cognitive and social development in preschoolers.', image: 'https://images.unsplash.com/photo-1617763589710-36d34096abcc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Nurturing Creativity in Young Minds', author: 'Mr. Rajan', date: 'January 15, 2024', excerpt: 'Learn how we foster creativity and imagination in our curriculum.', image: 'https://images.unsplash.com/photo-1513682121497-80211f36a7d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Parent Testimonial: Our Journey at Ant Play School', author: 'Mrs. Sharma', date: 'December 10, 2023', excerpt: 'A parent shares their experience and their child\'s growth at our school.', image: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
];

const PhotoGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {photos.map((photo) => (
        <Dialog key={photo.id}>
          <DialogTrigger asChild>
            <Card className="cursor-pointer overflow-hidden card-hover">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-display text-lg mb-1">{photo.title}</h3>
                <p className="text-gray-600 text-sm">{photo.description}</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <div>
              <img 
                src={photo.url} 
                alt={photo.title} 
                className="w-full max-h-[70vh] object-contain"
              />
              <div className="mt-4">
                <h3 className="font-display text-xl mb-1">{photo.title}</h3>
                <p className="text-gray-600">{photo.description}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
};

const VideoGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {videos.map((video) => (
        <Dialog key={video.id}>
          <DialogTrigger asChild>
            <Card className="cursor-pointer overflow-hidden card-hover">
              <div className="relative aspect-w-16 aspect-h-9">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <Play size={48} className="text-white" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-display text-lg mb-1">{video.title}</h3>
                <p className="text-gray-600 text-sm">{video.description}</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <div>
              <div className="aspect-w-16 aspect-h-9">
                <iframe 
                  src={video.url} 
                  title={video.title} 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className="w-full h-[50vh]"
                ></iframe>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-xl mb-1">{video.title}</h3>
                <p className="text-gray-600">{video.description}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
};

const EventsSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <Card key={event.id} className="overflow-hidden card-hover">
          <div className="aspect-w-16 aspect-h-9 overflow-hidden">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
          <CardContent className="p-4">
            <div className="flex items-center mb-2 text-preschool-green">
              <Calendar size={16} className="mr-2" />
              <span className="text-sm">{event.date}</span>
            </div>
            <h3 className="font-display text-lg mb-1">{event.title}</h3>
            <p className="text-gray-600 text-sm">{event.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const BlogSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((blog) => (
        <Card key={blog.id} className="overflow-hidden card-hover">
          <div className="aspect-w-16 aspect-h-9 overflow-hidden">
            <img 
              src={blog.image} 
              alt={blog.title} 
              className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2 text-gray-500 text-sm">
              <span>{blog.author}</span>
              <span>{blog.date}</span>
            </div>
            <h3 className="font-display text-lg mb-2">{blog.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{blog.excerpt}</p>
            <button className="text-preschool-blue hover:text-preschool-pink transition-colors">
              Read More →
            </button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const Gallery = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-preschool-purple text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display mb-6">School Gallery</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Take a glimpse into the colorful world of Ant Play School through our photos, 
            videos, events, and stories.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-8">
              <TabsTrigger value="photos" className="py-3 text-lg flex items-center justify-center">
                <Image className="mr-2" size={16} />
                Photos
              </TabsTrigger>
              <TabsTrigger value="videos" className="py-3 text-lg flex items-center justify-center">
                <Play className="mr-2" size={16} />
                Videos
              </TabsTrigger>
              <TabsTrigger value="events" className="py-3 text-lg flex items-center justify-center">
                <Calendar className="mr-2" size={16} />
                Events
              </TabsTrigger>
              <TabsTrigger value="blog" className="py-3 text-lg flex items-center justify-center">
                <BookOpen className="mr-2" size={16} />
                Blog
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="photos">
              <PhotoGallery />
            </TabsContent>
            
            <TabsContent value="videos">
              <VideoGallery />
            </TabsContent>
            
            <TabsContent value="events">
              <EventsSection />
            </TabsContent>
            
            <TabsContent value="blog">
              <BlogSection />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
