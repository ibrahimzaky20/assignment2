import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Meals } from './meals/meals';
import { Team } from './team/team';
import { Contact } from './contact/contact';
import { PizzaMeal } from './pizza-meal/pizza-meal';
import { PastaMeal } from './pasta-meal/pasta-meal';
import { SeafoodMeal } from './seafood-meal/seafood-meal';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'}, 
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'meals',component:Meals},
    {path:'team',component:Team},
    {path:'contact',component:Contact},
    {path:'meals/pizza',component:PizzaMeal},
    {path:'meals/pasta',component:PastaMeal},
    {path:'meals/seafood',component:SeafoodMeal},
    

];
