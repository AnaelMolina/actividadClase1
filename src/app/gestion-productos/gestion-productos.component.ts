import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-gestion-productos',
  standalone: true,
  imports: [CommonModule, FormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './gestion-productos.component.html',   
  styleUrls: ['./gestion-productos.component.css']
})
export class GestionProductosComponent {
  codigoProducto: string = '';
  nombreProducto: string = '';
  costoProducto: number | null = null;
  precioProducto: number | null = null;
  valorProducto: number | null = null;
  mensaje: string = '';

  agregarProducto() {
    const costo  = Number(this.costoProducto);
    const precio = Number(this.precioProducto);
    const nombre = (this.nombreProducto || '').trim();

    if (!isFinite(precio) || precio < 10 || precio > 100) {
      this.mensaje = 'El precio está fuera de rango.';
      return;
    }

    const patronCodigo = /^[A-Za-z]\d+$/;
    if (!patronCodigo.test(this.codigoProducto)) {
      this.mensaje = 'El código debe iniciar con una letra seguida de números.';
      return;
    }

    if (nombre.length < 5) {
      this.mensaje = 'El nombre del producto debe tener mínimo 5 caracteres.';
      return;
    }

    if (!isFinite(costo) || costo <= 0) {
      this.mensaje = 'Ingrese un costo válido.';
      return;
    }

    this.mensaje = 'Producto agregado correctamente';
  }
}
