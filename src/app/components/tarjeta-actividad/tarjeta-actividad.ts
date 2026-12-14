import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tarjeta-actividad',
  styleUrl: './tarjeta-actividad.css',
  templateUrl: './tarjeta-actividad.html',
})
export class TarjetaActividad {
  titulo = input('');
  horario = input('');
  descripcion = input('');
  verComentarios = output<string>();
}
