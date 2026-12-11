import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Skills } from './skills/skills';
import { Header } from './header/header';
import { Projects } from './projects/projects';
import { About } from './about/about';
import { Contacts } from './contacts/contacts';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Skills, Header, Projects, About, Contacts],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'jeybii-portfolio';
}
