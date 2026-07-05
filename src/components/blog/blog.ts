import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog {
  posts = [
    {
      title: 'Designing Interfaces that Delight Users',
      category: 'UI/UX Design',
      date: 'July 2, 2026',
      readTime: '5 min read',
      excerpt: 'Learn the core principles behind crafting intuitive interfaces that users love interacting with daily.',
      image: '🎨',
      bgGrad: 'linear-gradient(135deg, #FF9F43 0%, #FF5252 100%)'
    },
    {
      title: 'How to Optimize Angular App Performance',
      category: 'Development',
      date: 'June 28, 2026',
      readTime: '8 min read',
      excerpt: 'A comprehensive guide on performance tuning techniques, lazy loading, and SSR configurations.',
      image: '⚡',
      bgGrad: 'linear-gradient(135deg, #2087F2 0%, #00C6FF 100%)'
    },
    {
      title: 'The Future of Mobile UX Trends',
      category: 'Design Trends',
      date: 'June 15, 2026',
      readTime: '6 min read',
      excerpt: 'Exploring the shift toward micro-interactions, dark UI standards, and spatial computing designs.',
      image: '📱',
      bgGrad: 'linear-gradient(135deg, #8A2387 0%, #E94057 100%)'
    }
  ];
}
