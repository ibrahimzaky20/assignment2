import { Component } from '@angular/core';
import { Pasta } from '../services/pasta';

@Component({
  selector: 'app-pasta-meal',
  imports: [],
  templateUrl: './pasta-meal.html',
  styleUrl: './pasta-meal.css'
})
export class PastaMeal {
  
  pastaData: any[] = [];
  private pastaSubscription: any;

  constructor(private pasta:Pasta) {}

  ngOnInit() {
    this.pastaSubscription = this.pasta.getPasta().subscribe({
      next: (data) => {
        this.pastaData = data.recipes;
      },
    });
  }
  ngOnDestroy() {
    if (this.pastaSubscription) {
      this.pastaSubscription.unsubscribe();
    }
  }


}
