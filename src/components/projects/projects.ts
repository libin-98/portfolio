import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  selectedCategory = signal('All');

  categories = ['All', 'Mobile', 'Web', 'Design'];

  allProjects = [
    {
      title: 'E-Learning Platform App',
      category: 'Mobile',
      description: 'A mobile learning experience with interactive quiz widgets, customized dashboards, and video courses.',
      tags: ['Figma', 'UI/UX', 'Mobile App'],
      icon: '🎓',
      bgGrad: 'linear-gradient(135deg, #FFB800 0%, #FF8A00 100%)'
    },
    {
      title: 'Fintech Analytics Dashboard',
      category: 'Web',
      description: 'A responsive dashboard displaying clean, interactive data visualizations for personal asset management.',
      tags: ['React', 'Sass', 'Charts.js'],
      icon: '📊',
      bgGrad: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)'
    },
    {
      title: 'Eco-Smart Home System',
      category: 'Design',
      description: 'A minimal dashboard conceptualized to control smart home energy use and lighting presets.',
      tags: ['Figma', 'Prototyping', 'IoT Design'],
      icon: '🌱',
      bgGrad: 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
    },
    {
      title: 'Food Delivery Platform',
      category: 'Mobile',
      description: 'Fast and intuitive food delivery mobile client layout with real-time tracking dashboard concepts.',
      tags: ['Flutter', 'Figma', 'Firebase'],
      icon: '🍕',
      bgGrad: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)'
    },
    {
      title: 'Creative Agency Website',
      category: 'Web',
      description: 'A sleek portfolio site template built for creative agencies using minimal design and heavy animations.',
      tags: ['HTML5', 'CSS Grid', 'GSAP'],
      icon: '✨',
      bgGrad: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)'
    },
    {
      title: 'Travel Planner Application',
      category: 'Design',
      description: 'An interactive travel booking design centered around community guidelines and visual travel logging.',
      tags: ['Figma', 'Illustrator', 'Wireframing'],
      icon: '✈️',
      bgGrad: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)'
    }
  ];

  setCategory(category: string) {
    this.selectedCategory.set(category);
  }

  getFilteredProjects() {
    const cat = this.selectedCategory();
    if (cat === 'All') {
      return this.allProjects;
    }
    return this.allProjects.filter(p => p.category === cat);
  }
}
