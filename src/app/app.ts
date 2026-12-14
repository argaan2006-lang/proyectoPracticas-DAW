import { Component, signal } from '@angular/core';
import { Cabecera } from './components/cabecera/cabecera';
import { Pie } from './components/pie/pie';
import { Banner } from './components/banner/banner';
import { Horario } from './components/horario/horario';
import { Actividades } from './components/actividades/actividades';
import { Galeria } from './components/galeria/galeria';


@Component({
  imports: [Cabecera, Pie, Banner, Horario, Actividades, Galeria],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal(''); //Nombre que tenga el proyecto o el titulo del html
}
