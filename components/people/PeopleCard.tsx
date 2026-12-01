'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { GraduationCap, Lightbulb, Building, Trophy, Sparkles, Globe, Youtube } from 'lucide-react';
import { cn } from '@/lib/utils';
import { peopleData, type Person } from '@/data/people';

interface PeopleCardProps {
  item: Person;
  index: number;
}

function PeopleCard({ item, index }: PeopleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-card rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Image Section */}
          <div className="md:w-[22%] flex-shrink-0">
            <div className="relative w-full h-60 md:h-72 rounded-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 22vw"
              />
            </div>
            
            {/* Homepage / YouTube Links */}
            {(item.homepage || item.youtube) && (
              <div className="flex flex-col items-center gap-1 mt-3">
                {item.homepage && (
                  <Link
                    href={item.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{item.homepage.replace(/^https?:\/\//, '').replace(/\/home\/?$/, '')}</span>
                  </Link>
                )}
                {item.youtube && (
                  <Link
                    href={item.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Youtube className="w-4 h-4 mr-2 flex-shrink-0" />
                    YouTube
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="md:w-[78%] space-y-2">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-1">{item.name}</h3>
              <p className="text-lg text-muted-foreground">{item.degree}</p>
            </div>

            <div className="space-y-2">
              {/* Education */}
              <div className="flex items-start">
                <GraduationCap className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{item.education}</span>
              </div>

              {/* Research */}
              <div className="flex items-start">
                <Lightbulb className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{item.research}</span>
              </div>

              {/* Work Experience */}
              {item.work && item.work.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-medium text-muted-foreground mb-2 flex items-center">
                    <Building className="w-4 h-4 mr-2 flex-shrink-0" />
                    Work Experience
                  </h4>
                  <ul className="space-y-1 list-disc list-inside ml-1 text-muted-foreground">
                    {item.work.map((workItem, i) => (
                      <li key={i}>{workItem}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Research Highlights */}
              {item.researchHighlights && item.researchHighlights.length > 0 && (
                <div>
                  <h4 className="font-medium text-muted-foreground mb-2 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 flex-shrink-0" />
                    Research Highlights
                  </h4>
                  <ul className="space-y-1 list-disc list-inside ml-1 text-muted-foreground">
                    {item.researchHighlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Achievements */}
              {item.achievements && item.achievements.length > 0 && (
                <div>
                  <h4 className="font-medium text-muted-foreground mb-2 flex items-center">
                    <Trophy className="w-4 h-4 mr-2 flex-shrink-0" />
                    Achievements
                  </h4>
                  <ul className="space-y-1 list-disc list-inside ml-1 text-muted-foreground">
                    {item.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PeopleCards() {
  return (
    <div className="space-y-8">
      {peopleData.map((item, index) => (
        <PeopleCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}