import { Doctor, Department, Testimonial } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardio',
    name: 'Heart Institute',
    description: 'Pioneering cardiac care with a focus on minimally invasive procedures and preventive cardiology.',
    iconName: 'HeartPulse',
  },
  {
    id: 'neuro',
    name: 'Neuroscience',
    description: 'Comprehensive care for the brain and spine, utilizing the latest in neuro-navigation technology.',
    iconName: 'Brain',
  },
  {
    id: 'ortho',
    name: 'Orthopedics & Sports',
    description: 'Restoring mobility through advanced joint replacement and dedicated sports medicine rehabilitation.',
    iconName: 'Bone',
  },
  {
    id: 'peds',
    name: 'Pediatrics',
    description: 'Family-centered care for our youngest patients, from newborn intensive care to adolescent health.',
    iconName: 'Baby',
  },
  {
    id: 'oncology',
    name: 'Cancer Center',
    description: 'Compassionate, personalized oncology care combining cutting-edge research with holistic support.',
    iconName: 'Microscope',
  },
  {
    id: 'emergency',
    name: 'Trauma & Emergency',
    description: 'Level 1 Trauma Center staffed 24/7 by board-certified emergency medicine specialists.',
    iconName: 'Siren',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Evelyn Hayes',
    specialty: 'Senior Neurologist',
    experience: 24,
    // Professional female doctor, confident
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'With over two decades of experience, Dr. Hayes leads our Neuroscience department with a focus on compassionate, patient-centric diagnosis and treatment plans.',
    availability: ['Mon', 'Wed', 'Fri'],
  },
  {
    id: 'd2',
    name: 'Dr. Marcus Sterling',
    specialty: 'Chief of Cardiology',
    experience: 19,
    // Professional male doctor
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Dr. Sterling is renowned for his expertise in interventional cardiology and his dedication to preventive heart health education in the community.',
    availability: ['Tue', 'Thu', 'Sat'],
  },
  {
    id: 'd3',
    name: 'Dr. Sarah Al-Fayed',
    specialty: 'Orthopedic Surgeon',
    experience: 15,
    // Female doctor, diverse
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Specializing in sports injuries, Dr. Al-Fayed helps athletes and active individuals return to peak performance through minimally invasive techniques.',
    availability: ['Mon', 'Tue', 'Fri'],
  },
  {
    id: 'd4',
    name: 'Dr. David Chen',
    specialty: 'Pediatric Lead',
    experience: 12,
    // Male doctor, friendly
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
    bio: 'Dr. Chen believes in treating the whole child, not just the symptom. His gentle approach puts both children and parents at ease.',
    availability: ['Wed', 'Thu', 'Fri'],
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Margaret Thomspon',
    treatment: 'Knee Replacement',
    quote: 'From the moment I walked in, I felt seen and heard. The recovery suites felt more like a hotel than a hospital.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100',
  },
  {
    id: 't2',
    name: 'Robert Davis',
    treatment: 'Emergency Care',
    quote: 'The speed and coordination of the emergency team was phenomenal. They saved my life, plain and simple.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100',
  },
  {
    id: 't3',
    name: 'Emily Chen',
    treatment: 'Maternity',
    quote: 'Giving birth at Nova was a beautiful experience. The nurses were incredibly supportive and attentive to my every need.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100',
  },
];
