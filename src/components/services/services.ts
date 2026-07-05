import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services = [
    {
      title: 'UI/UX Design',
      description: 'Creating visually stunning, user-centered digital designs that provide seamless experiences across web and mobile platforms.',
      icon: '📐',
      colorClass: 'blue-grad'
    },
    {
      title: 'Web Development',
      description: 'Building modern, high-performance websites and web applications using clean, scalable, and responsive code.',
      icon: '💻',
      colorClass: 'orange-grad'
    },
    {
      title: 'Mobile Apps',
      description: 'Designing and prototyping native or cross-platform mobile user interfaces optimized for usability and performance.',
      icon: '📱',
      colorClass: 'purple-grad'
    },
    {
      title: 'Brand Identity',
      description: 'Developing strong, memorable visual identities, logos, and style guidelines that help brands stand out in the market.',
      icon: '🎨',
      colorClass: 'green-grad'
    }
  ];
}
