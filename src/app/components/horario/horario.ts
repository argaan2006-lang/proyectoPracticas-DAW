import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-horario',
  styleUrl: './horario.css',
  templateUrl: './horario.html',
})
export class Horario {
  estacion = 'Inverno';
  horarioActual = 'Luns a venres: 10:00 - 18:00 · Sáb, dom e festivos: 11:00 - 19:00';

  ngOnInit() {
    const mes = new Date().getMonth(); 

    if (mes >= 2 && mes <= 4) {
      this.estacion = 'Primavera';
      this.horarioActual = 'Luns a domingo: 10:00 - 19:00';
    } else if (mes >= 5 && mes <= 7) {
      this.estacion = 'Verán';
      this.horarioActual = 'Luns a domingo: 10:00 - 20:00';
    } else if (mes >= 8 && mes <= 10) {
      this.estacion = 'Outono';
      this.horarioActual = 'Luns a domingo: 10:00 - 19:00';
    }
  }
}
