import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Summary } from './components/summary/summary';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'summary',component:Summary},
    {path:'skills',component:Skills},
    {path:'projects',component:Projects},
    {path:'contact',component:Contact}
];
