import { Routes } from '@angular/router';
import { ItemList } from './features/item-list/item-list';

export const routes: Routes = [
  { path: '', component: ItemList },
  { path: '**', redirectTo: '' },
];
