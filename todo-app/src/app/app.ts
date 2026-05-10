import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemComponent } from './item/item'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,ItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  componentTitle = 'Мій список завдань';
  
  items = [
    { description: 'Вивчити Angular', done: false },
    { description: 'Здати лабораторну', done: false },
    { description: 'Погодувати кота', done: true }
  ];

  remove(item: any) {
    this.items.splice(this.items.indexOf(item), 1);
  }
  addItem(description: string) {
    if (description) {
      this.items.push({ description, done: false });
    }
  }

  filter: 'all' | 'active' | 'done' = 'all'; 

  get itemsList() {
    if (this.filter === 'all') {
      return this.items;
    }
    return this.items.filter((item) => 
      this.filter === 'done' ? item.done : !item.done
    );
  }
  
}

