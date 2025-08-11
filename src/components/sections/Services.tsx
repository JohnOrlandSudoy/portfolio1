import React from 'react';
import * as Icons from 'lucide-react';
import { services } from '../../config/site';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            What We Do Best
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive solutions to help your business thrive in the digital world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const IconComponent = Icons[service.icon as keyof typeof Icons] as React.ComponentType<{className?: string}>;
            
            return (
              <Card key={service.id} className="p-8 text-center group">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, index) => (
                    <li 
                      key={index}
                      className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center"
                    >
                      <Icons.Check className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
                  Learn More
                </Button>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="primary" size="lg">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};