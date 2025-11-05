export type Venue = {
  id: string | number;
  title?: string;
  name?: string;
  image?: string;
  coverImage?: string;
  photo?: string;
  thumbnail?: string;

  city?: string;
  district?: string;

  rating?: number;
  reviews?: number;
  views?: number;
  comments?: number;

  tags?: string[];
  photos?: string[];
};
