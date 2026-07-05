import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-featured-projects',
  imports: [RouterLink],
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.scss',
})
export class FeaturedProjects {
  projects = [
    {
      title: 'E-Learning Platform App',
      category: 'Mobile Application',
      description: 'A mobile learning experience with interactive quiz widgets, customized dashboards, and video courses.',
      tags: ['Figma', 'UI/UX', 'Mobile App'],
      icon: '🎓',
      bgGrad: 'linear-gradient(135deg, #FFB800 0%, #FF8A00 100%)'
    },
    {
      title: 'Fintech Analytics Dashboard',
      category: 'Web Application',
      description: 'A responsive dashboard displaying clean, interactive data visualizations for personal asset management.',
      tags: ['React', 'Sass', 'Charts.js'],
      icon: '📊',
      bgGrad: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)'
    },
    {
      title: 'Eco-Smart Home System',
      category: 'Smart UI/UX Design',
      description: 'A minimal dashboard conceptualized to control smart home energy use and lighting presets.',
      tags: ['Figma', 'Prototyping', 'IoT Design'],
      icon: '🌱',
      bgGrad: 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
    }
  ];
}
