export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  image: string;
  bio: string;
  availability: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  iconName: string; // Mapping to Lucide icons
}

export interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  quote: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
