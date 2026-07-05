import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  contactInfo = {
    email: 'hello@michaeldesign.com',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA',
    socials: [
      { name: 'Dribbble', link: '#', icon: '🏀' },
      { name: 'Behance', link: '#', icon: '🎨' },
      { name: 'LinkedIn', link: '#', icon: '💼' },
      { name: 'Twitter', link: '#', icon: '🐦' }
    ]
  };

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    alert(`Thank you ${this.formData.name}! Your message has been sent successfully.`);
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
