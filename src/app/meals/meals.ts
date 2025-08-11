import { Component } from '@angular/core';
import { PizzaMeal } from '../pizza-meal/pizza-meal';
import { PastaMeal } from '../pasta-meal/pasta-meal';
import { SeafoodMeal } from '../seafood-meal/seafood-meal';

 


@Component({
  selector: 'app-meals',
  imports: [PizzaMeal,PastaMeal,SeafoodMeal],
  templateUrl: './meals.html',
  styleUrl: './meals.css'
})
export class Meals {

}
