import { Component, inject, OnInit } from '@angular/core';
import { ServicioFamiliarService } from '../servicio-familiar.service';

@Component({
  selector: 'app-hermano',
  templateUrl: './hermano.component.html',
  styleUrls: ['./hermano.component.css']
})
export class HermanoComponent implements OnInit{

  nombre?:string;
  pregunta?:string;

  // constructor(
  //   public _servicioFamiliar : ServicioFamiliarService
  //   ){

  //   }
  
  private _servicioFamiliar2 = inject(ServicioFamiliarService)


  ngOnInit(): void {
    this._servicioFamiliar2.setHermanoPequeño('Felipe')
    this.nombre = this._servicioFamiliar2.getHermanoPequeño();
  }

  saludar(){
    this._servicioFamiliar2.saludar(this._servicioFamiliar2.getHermanoGrande() || '')
  }

  preguntar(){
    this.pregunta = this._servicioFamiliar2.preguntarPorHijo()
  }
  // preguntar(){
  //   console.log(this.pregunta = this._servicioFamiliar.preguntarPorHijo())
  // }

}
