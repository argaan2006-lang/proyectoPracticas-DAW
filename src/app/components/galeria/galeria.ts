import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-galeria',
  styleUrl: './galeria.css',
  templateUrl: './galeria.html',
})
export class Galeria {
  elementos = [
    { titulo: 'Sala Nautilus', subtitulo: 'O gran tanque oceánico' },
    { titulo: 'Focas do Atlántico', subtitulo: 'Zona exterior mariña' },
    { titulo: 'Maremagnum', subtitulo: 'Ecosistemas costeiros' },
    { titulo: 'Acuario infantil', subtitulo: 'Espazo didáctico' },
    { titulo: 'Auditorio', subtitulo: 'Charlas e monólogos' },
    { titulo: 'Miradoiro atlántico', subtitulo: 'Vistas sobre a costa' }
  ];
}
