import { Component } from '@angular/core';
import { Pizza } from '../services/pizza';

@Component({
  selector: 'app-pizza-meal',
  imports: [],
  templateUrl: './pizza-meal.html',
  styleUrl: './pizza-meal.css'
})
export class PizzaMeal {
  pizzaData: any[] = [];
  private pizzaSubscription: any;
  
  constructor(private pizzaService: Pizza) {}

  ngOnInit() {
    this.pizzaSubscription = this.pizzaService.getPizza().subscribe({
      next: (data) => {
        this.pizzaData = data.recipes;
      },
     
    });
  }
  ngOnDestroy() {
    if (this.pizzaSubscription) {
      this.pizzaSubscription.unsubscribe();
    }
  }
  

}
