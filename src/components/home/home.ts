import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { About } from '../about/about';
import { Services } from '../services/services';
import { FeaturedProjects } from '../featured-projects/featured-projects';
import { Blog } from '../blog/blog';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Services, FeaturedProjects, Blog, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
