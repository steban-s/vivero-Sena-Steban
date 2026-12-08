import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

interface Planta {
  id: number;
  nombre: string;
  altura: number;
  tipo: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-vivero',
  styleUrl: './vivero.css',
  templateUrl: './vivero.html',
})
export class Vivero {
  nombre = '';
  altura: number | null = null;
  tipo = '';
  error = '';
  plantas: Planta[] = [];
  siguienteId = 1;
  total = 0;
  altas = 0;
  bajas = 0;

  registrar() {
    if (!this.nombre.trim()) {
      this.error = 'El nombre de la planta es obligatorio.';
      return;
    }
    if (this.altura === null || !Number.isInteger(this.altura) || this.altura <= 0) {
      this.error = 'La altura debe ser un número entero mayor que 0.';
      return;
    }
    if (!this.tipo) {
      this.error = 'Debe seleccionar un tipo de planta.';
      return;
    }

    this.plantas.push({
      id: this.siguienteId++,
      nombre: this.nombre,
      altura: this.altura,
      tipo: this.tipo
    });

    this.total = this.plantas.length;
    this.altas = this.plantas.filter(p => p.altura >= 30).length;
    this.bajas = this.plantas.filter(p => p.altura < 30).length;

    this.nombre = '';
    this.altura = null;
    this.tipo = '';
    this.error = '';
  }

  eliminar(id: number) {
    this.plantas = this.plantas.filter(p => p.id !== id);

    this.total = this.plantas.length;
    this.altas = this.plantas.filter(p => p.altura >= 30).length;
    this.bajas = this.plantas.filter(p => p.altura < 30).length;
  }
}
