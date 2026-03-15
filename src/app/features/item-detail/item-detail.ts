import {
  Component,
  Input,
  Output,
  EventEmitter,
  inject,
  signal,
  OnChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemService } from '../../core/services/item.service';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-item-detail',
  imports: [CommonModule, FormsModule],
  templateUrl: './item-detail.html',
  styleUrl: './item-detail.css',
})
export class ItemDetail implements OnChanges {
  @Input({ required: true }) id!: number;
  @Input({ required: true }) item!: Item;
  @Output() itemUpdated = new EventEmitter<Item>();

  private itemService = inject(ItemService);

  newTitle = signal('');
  saving = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  ngOnChanges(): void {
    this.newTitle.set(this.item.title);
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  saveTitle(): void {
    const title = this.newTitle().trim();
    if (!title || title === this.item.title) return;

    this.saving.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    this.itemService.updateTitle(this.id, title).subscribe({
      next: (updatedItem) => {
        this.saving.set(false);
        this.successMessage.set('Titre mis à jour avec succès.');
        this.itemUpdated.emit(updatedItem);
      },
      error: (err: Error) => {
        this.saving.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }
}
