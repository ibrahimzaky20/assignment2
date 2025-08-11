import { Component, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'app-team',
  imports: [],
  templateUrl: './team.html',
  styleUrl: './team.css'
})
export class Team {
@ViewChild('parent') parent!: any;
display() {
    this.parent.nativeElement.style.display = 'none';
  }
}
