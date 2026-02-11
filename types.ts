
export interface Notice {
  id: string;
  title: string;
  date: string;
  description: string;
  category: 'Meeting' | 'Camp' | 'Exam' | 'General';
  isPinned?: boolean;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  image: string;
  description: string;
  learning: string;
  category: 'Camping' | 'Training' | 'Social' | 'National' | 'Jamboree';
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  type: 'image' | 'video';
  date: string;
}
