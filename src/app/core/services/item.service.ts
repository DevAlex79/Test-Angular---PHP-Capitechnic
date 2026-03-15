import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Item, ItemsResponse } from '../../models/item.model';

const API_URL = '/items';

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private http = inject(HttpClient);

  getItems(): Observable<{ id: number; item: Item }[]> {
    return this.http.get<ItemsResponse>(API_URL).pipe(
      map((response) =>
        Object.entries(response).map(([key, item]) => ({
          id: Number(key),
          item,
        }))
      )
    );
  }

  updateTitle(id: number, title: string): Observable<Item> {
    return this.http.put<Item>(`${API_URL}/${id}`, { title });
  }
}
