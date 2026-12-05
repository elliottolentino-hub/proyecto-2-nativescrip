import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { ItemsService, Item } from '../services/items.service';

@Component({
  selector: 'ns-detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  item: Item | undefined;

  constructor(
    private route: ActivatedRoute,
    private itemsService: ItemsService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.item = this.itemsService.getItemById(id);
  }

  volver(): void {
    this.routerExtensions.back();
  }
}
