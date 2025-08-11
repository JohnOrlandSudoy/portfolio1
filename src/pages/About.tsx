import React from 'react';
import { Card } from '../components/ui/Card';

export const About: React.FC = () => {
  return (
    <div className="pt-20 pb-16 bg-white dark:bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            About Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Learn more about our story, mission, and the team behind the success
          </p>
        </div>

        <div className="space-y-12">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Our Story
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Founded in 2020, we started with a simple mission: to help businesses create 
                stunning digital experiences that drive results. What began as a small team of 
                passionate developers and designers has grown into a full-service digital agency 
                serving clients worldwide.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Today, we've helped over 500+ businesses transform their digital presence, 
                from startups to Fortune 500 companies. Our commitment to quality, innovation, 
                and client success remains at the heart of everything we do.
              </p>
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              To empower businesses with cutting-edge digital solutions that not only meet today's 
              challenges but anticipate tomorrow's opportunities. We believe in creating lasting 
              partnerships built on trust, transparency, and exceptional results.
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-300">Projects Completed</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-300">Team Members</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
              <div className="text-gray-600 dark:text-gray-300">Client Rating</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};