import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Comentario } from '../../comentario';

@Component({
  imports: [FormsModule],
  selector: 'app-comentarios',
  styleUrl: './comentarios.css',
  templateUrl: './comentarios.html',
})
export class Comentarios {
  titulo = '';
  texto = '';
  respondiendoA: number | null = null;
  textoRespuesta = '';

  comentarios: Comentario[] = [
    {
      titulo: 'Muy interesante',
      usuario: 'Marina',
      texto: 'Pudimos ver cómo comen los habitantes del Nautilus y nos explicaron muchas curiosidades.',
      utiles: 0
    },
    {
      titulo: 'Repetiría sin dudar',
      usuario: 'Diego',
      texto: 'Buena actividad para hacer en familia durante la visita al Aquarium Finisterrae.',
      utiles: 0
    }
  ];

  publicar() {
    if (!this.texto.trim()) return;

    this.comentarios.push({
      titulo: this.titulo.trim() || 'Comentario',
      usuario: 'Visitante',
      texto: this.texto.trim(),
      utiles: 0
    });

    this.titulo = '';
    this.texto = '';
  }

  sumarUtil(comentario: Comentario) {
    comentario.utiles++;
  }

  toggleRespuesta(index: number) {
    this.respondiendoA = this.respondiendoA === index ? null : index;
    this.textoRespuesta = '';
  }

  enviarRespuesta(comentario: Comentario) {
    if (!this.textoRespuesta.trim()) return;

    comentario.respuestas = comentario.respuestas ?? [];
    comentario.respuestas.push(this.textoRespuesta.trim());
    this.textoRespuesta = '';
    this.respondiendoA = null;
  }
}