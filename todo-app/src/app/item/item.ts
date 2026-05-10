
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.html', // переконайся, що назва збігається
  styleUrl: './item.css'
})
export class ItemComponent {
  editable = false;

  @Input() item!: { description: string; done: boolean };
  @Output() remove = new EventEmitter();

  saveItem(description: string) {
    if (!description) return;
    this.editable = false;
    this.item.description = description;
  }
}