import { Component } from '@angular/core';
import { TarjetaActividad } from '../tarjeta-actividad/tarjeta-actividad';
import { Comentarios } from '../comentarios/comentarios';

@Component({
  imports: [TarjetaActividad, Comentarios],
  selector: 'app-actividades',
  styleUrl: './actividades.css',
  templateUrl: './actividades.html',
})
export class Actividades {
  actividadSeleccionada: string | null = null;

  listaActividades = [
    {
      titulo: 'Alimentación no Nautilus',
      horario: '12:00 e 17:00 h',
      descripcion: 'Observación da alimentación das especies do tanque Nautilus.'
    },
    {
      titulo: 'Alimentación de focas',
      horario: '12:00 e 17:00 h',
      descripcion: 'Coñece de preto os hábitos e coidados das focas do Aquarium.'
    },
    {
      titulo: 'Monólogos no Aquarium',
      horario: 'Sábados e domingos ás 18:00 h',
      descripcion: 'Divulgación científica en clave de humor no auditorio.'
    }
  ];

  toggleComentarios(titulo: string) {
    this.actividadSeleccionada =
      this.actividadSeleccionada === titulo ? null : titulo;
  }

}
