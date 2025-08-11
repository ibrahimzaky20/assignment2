import { Component } from '@angular/core';
import { SeaFood } from '../services/sea-food';

@Component({
  selector: 'app-seafood-meal',
  imports: [],
  templateUrl: './seafood-meal.html',
  styleUrl: './seafood-meal.css'
})
export class SeafoodMeal {
  seafoodData : any[] = [];
  private seafoodSubscription: any;

  constructor(private seafood:SeaFood) {}

  ngOnInit() {
    this.seafoodSubscription = this.seafood.getSeaFood().subscribe({
      next: (data) => {
        this.seafoodData = data.recipes;
      }
    });
  }

  ngOnDestroy() {
    if (this.seafoodSubscription) {
      this.seafoodSubscription.unsubscribe();
    }
  }
}
