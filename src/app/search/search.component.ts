import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { Toast } from '@nativescript-community/ui-toasts';
import { ItemsService, Item } from '../services/items.service';

@Component({
  selector: 'ns-search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  textoBusqueda = '';
  items: Item[] = [];

  constructor(
    private itemsService: ItemsService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.items = this.itemsService.getItems();
  }

  get itemsFiltrados(): Item[] {
    const filtro = this.textoBusqueda.trim().toLowerCase();
    if (!filtro) {
      return this.items;
    }
    return this.items.filter(
      (i) =>
        i.nombre.toLowerCase().includes(filtro) ||
        i.categoria.toLowerCase().includes(filtro)
    );
  }

  irADetalle(item: Item): void {
    this.routerExtensions.navigate(['/detail', item.id]);
  }

  onPullRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const nuevo = this.itemsService.agregarAleatorio();
      this.items = [...this.itemsService.getItems()];
      pullRefresh.refreshing = false;
      this.mostrarToast(`Agregado: ${nuevo.nombre}`);
    }, 900);
  }

  cambiarCategoria(item: Item): void {
    action({
      title: 'Cambiar categoría',
      message: `Actual: ${item.categoria}`,
      cancelButtonText: 'Cancelar',
      actions: ['Tecnología', 'Audio', 'Accesorios', 'Hogar', 'Ofertas'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        item.categoria = result;
        this.mostrarToast(`Categoría actualizada a ${result}`);
      }
    });
  }

  onGestoYAnimacion(args: any): void {
    const vista = args.object;
    vista
      .animate({
        rotate: 360,
        backgroundColor: '#22c55e',
        duration: 500,
      })
      .then(() => {
        vista.rotate = 0;
        vista.backgroundColor = '#e2e8f0';
        this.mostrarToast('Gesto y animación ejecutados');
      })
      .catch(() => {
        vista.rotate = 0;
      });
  }

  mostrarToast(mensaje: string): void {
    Toast.makeText(mensaje).show();
  }
}
