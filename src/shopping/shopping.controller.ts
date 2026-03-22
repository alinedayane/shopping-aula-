import { Controller, Get, Post, Body } from '@nestjs/common';
import { ShoppingService } from './shopping.service';
import type { Shopping } from './shopping.interface';

@Controller('shopping')
export class ShoppingController {
  constructor(private readonly shoppingService: ShoppingService) {}

  @Post()
  addItem(@Body() item: Shopping) {
    return this.shoppingService.addItem(item);
  }

  @Get()
  getItems() {
    return this.shoppingService.getItems();
  }
}