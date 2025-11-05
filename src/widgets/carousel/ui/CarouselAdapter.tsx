import React from 'react';
import { CatalogItem } from '@entities/catalog/model/types';
import { SnapCarousel } from './SnapCarousel';

export interface CarouselProps {
  title: string;
  items: CatalogItem[];
}

export const Carousel: React.FC<CarouselProps> = (({ title, items }) => {
  return (<SnapCarousel title={title} items={items} />);
});
