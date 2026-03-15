import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService } from '../../core/services/item.service';
import { Item } from '../../models/item.model';
import { ItemDetail } from '../item-detail/item-detail';

interface ItemEntry {
  id: number;
  item: Item;
}

@Component({
  selector: 'app-item-list',
  imports: [CommonModule, ItemDetail],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemList implements OnInit {
  private itemService = inject(ItemService);

  items = signal<ItemEntry[]>([]);
  selectedEntry = signal<ItemEntry | null>(null);
  errorMessage = signal<string | null>(null);
  loading = signal(false);

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.itemService.getItems().subscribe({
      next: (entries) => {
        this.items.set(entries);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      },
    });
  }

  selectItem(entry: ItemEntry): void {
    this.selectedEntry.set(entry);
  }

  onItemUpdated(updatedItem: Item): void {
    const current = this.selectedEntry();
    if (current === null) return;

    const updatedEntry: ItemEntry = { id: current.id, item: updatedItem };
    this.selectedEntry.set(updatedEntry);
    this.items.update((list) =>
      list.map((e) => (e.id === current.id ? updatedEntry : e))
    );
  }
}
