import { Injectable } from '@angular/core';

export interface Item {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private items: Item[] = [
    {
      id: 1,
      nombre: 'Laptop Pro',
      categoria: 'Tecnología',
      descripcion: 'Equipo de alto rendimiento para trabajo y estudio.',
    },
    {
      id: 2,
      nombre: 'Auriculares BT',
      categoria: 'Audio',
      descripcion: 'Sonido inalámbrico con cancelación de ruido.',
    },
    {
      id: 3,
      nombre: 'Teclado Mecánico',
      categoria: 'Accesorios',
      descripcion: 'Interruptores táctiles compactos.',
    },
  ];

  getItems(): Item[] {
    return this.items;
  }

  getItemById(id: number): Item | undefined {
    return this.items.find((i) => i.id === id);
  }

  agregarAleatorio(): Item {
    const id = this.items.length + 1;
    const nombres = ['Cámara HD', 'Mochila Urbana', 'Smartwatch', 'Bocina Portátil'];
    const categorias = ['Tecnología', 'Hogar', 'Accesorios', 'Ofertas'];
    const nuevo: Item = {
      id,
      nombre: `${nombres[id % nombres.length]} #${id}`,
      categoria: categorias[id % categorias.length],
      descripcion: 'Elemento agregado al deslizar hacia abajo (Pull to Refresh).',
    };
    this.items.unshift(nuevo);
    return nuevo;
  }
  }

