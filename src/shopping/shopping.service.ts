import { Injectable } from '@nestjs/common';
import { Shopping } from './shopping.interface';

@Injectable()
export class ShoppingService {
  private items: Shopping[] = [];

  addItem(item: Shopping) {
    this.items.push(item);
    return item;
  }

  getItems() {
    return this.items;
  }
}