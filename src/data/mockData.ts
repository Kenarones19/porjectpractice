// src/data/mockData.ts
import { Alumni, Event, News } from '../types';

// Mock data for alumni profiles
// You can replace this with actual data or API calls
export const mockAlumni: Alumni[] = [
  {
    id: '1',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    graduationYear: 2020,
    email: 'juan.delacruz@example.com',
    phone: '+63 912 345 6789',
    batch: 'Batch 2020',
    currentOccupation: 'Software Engineer',
    company: 'Tech Solutions Inc.',
    profileImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Passionate software engineer with expertise in web development.',
    achievements: [
      {
        id: 'a1',
        title: 'Dean\'s Lister',
        description: 'Achieved Dean\'s List for 4 consecutive semesters',
        year: 2019,
        category: 'Academic'
      }
    ],
    education: [
      {
        id: 'e1',
        institution: 'University of the Philippines',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        startYear: 2020,
        endYear: 2024
      }
    ],
    socialLinks: {
      facebook: 'https://facebook.com/juandelacruz',
      linkedin: 'https://linkedin.com/in/juandelacruz'
    },
    isVerified: true
  },
  {
    id: '2',
    firstName: 'Maria',
    lastName: 'Santos',
    graduationYear: 2020,
    email: 'maria.santos@example.com',
    batch: 'Batch 2020',
    currentOccupation: 'Medical Student',
    company: 'National University Hospital',
    profileImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Currently pursuing my dream of becoming a doctor.',
    achievements: [
      {
        id: 'a2',
        title: 'Best in Science',
        description: 'Awarded Best in Science during senior year',
        year: 2020,
        category: 'Academic'
      }
    ],
    isVerified: true
  },
  {
    id: '3',
    firstName: 'Antonio',
    lastName: 'Reyes',
    graduationYear: 2019,
    email: 'antonio.reyes@example.com',
    batch: 'Batch 2019',
    currentOccupation: 'Business Analyst',
    company: 'Global Consulting Group',
    profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Helping businesses optimize their operations through data-driven insights.',
    isVerified: true
  },
  {
    id: '4',
    firstName: 'Sofia',
    lastName: 'Garcia',
    graduationYear: 2019,
    email: 'sofia.garcia@example.com',
    batch: 'Batch 2019',
    currentOccupation: 'Digital Marketing Specialist',
    company: 'Creative Media Agency',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Passionate about creating engaging digital campaigns.',
    isVerified: false
  },
  {
    id: '5',
    firstName: 'Miguel',
    lastName: 'Lim',
    graduationYear: 2021,
    email: 'miguel.lim@example.com',
    batch: 'Batch 2021',
    currentOccupation: 'Architecture Student',
    company: 'State University',
    profileImage: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Pursuing my passion for sustainable architectural design.',
    isVerified: true
  },
  {
    id: '6',
    firstName: 'Isabella',
    lastName: 'Cruz',
    graduationYear: 2021,
    email: 'isabella.cruz@example.com',
    batch: 'Batch 2021',
    currentOccupation: 'Journalism Student',
    company: 'Metro News Network',
    profileImage: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=600',
    bio: 'Aspiring journalist with a passion for storytelling.',
    isVerified: true
  }
];

// Mock data for events
export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'Annual Alumni Homecoming 2025',
    description: 'Join us for a night of reminiscing and reconnecting with your batch mates and teachers.',
    date: '2025-02-15',
    location: 'SIIT Campus Main Hall',
    imageUrl: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600',
    registrationLink: 'https://example.com/register'
  },
  {
    id: 'e2',
    title: 'Career Networking Night',
    description: 'Connect with fellow alumni and industry professionals to expand your professional network.',
    date: '2025-03-20',
    location: 'Grand Hotel Convention Center',
    imageUrl: 'https://images.pexels.com/photos/1181622/pexels-photo-1181622.jpeg?auto=compress&cs=tinysrgb&w=600',
    registrationLink: 'https://example.com/register'
  },
  {
    id: 'e3',
    title: 'Alumni Mentorship Program Launch',
    description: 'Be a mentor or mentee in our new program designed to help recent graduates navigate their careers.',
    date: '2025-04-10',
    location: 'Online via Zoom',
    imageUrl: 'https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=600',
    registrationLink: 'https://example.com/register'
  }
];

// Mock data for news and announcements
export const mockNews: News[] = [
  {
    id: 'n1',
    title: 'SIIT Alumnus Named Among Top 30 Under 30 Entrepreneurs',
    content: 'We are proud to announce that Juan Dela Cruz (Batch 2018) has been recognized as one of the Top 30 Under 30 Entrepreneurs by Business Magazine.',
    date: '2025-01-15',
    author: 'Alumni Relations Office',
    category: 'Achievement',
    imageUrl: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
    tags: ['achievement', 'entrepreneurship']
  },
  {
    id: 'n2',
    title: 'New Alumni Portal Features Launched',
    content: 'We\'ve added new features to our alumni portal, including enhanced search capabilities and a mentorship matching system.',
    date: '2025-01-05',
    author: 'IT Department',
    category: 'Announcement',
    imageUrl: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=600',
    tags: ['portal', 'technology']
  },
  {
    id: 'n3',
    title: 'Alumni Scholarship Fund Reaches ₱1 Million',
    content: 'Thanks to the generous contributions of our alumni, we have reached our target of ₱1 million for the scholarship fund.',
    date: '2024-12-20',
    author: 'Scholarship Committee',
    category: 'Fundraising',
    imageUrl: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=600',
    tags: ['scholarship', 'fundraising']
  }
];

// You can add more mock data categories as needed for your application