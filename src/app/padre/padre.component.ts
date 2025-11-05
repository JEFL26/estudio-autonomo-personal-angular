import { Component, OnInit } from '@angular/core';
import { ServicioFamiliarService } from '../servicio-familiar.service';

@Component({
  selector: 'app-padre',
  templateUrl: './padre.component.html',
  styleUrls: ['./padre.component.css']
})
export class PadreComponent implements OnInit{

  // se suelen poner los atributos definidos arriba del constructor
  nombre?:string;
  fecha?:Date = new Date();
  pregunta?:string;
  dolar?:number = 1000.5;
  pi?: number = Math.PI;
  factor:number = 0.5;
  
  constructor(
    private _servicioFamiliar : ServicioFamiliarService
  ){}

  

  ngOnInit(): void {
    this._servicioFamiliar.setHermanoGrande('juan')
    this.nombre = this._servicioFamiliar.getHermanoGrande();
  }

  saludar(){
    this._servicioFamiliar.saludar(this._servicioFamiliar.getHermanoPequeño() || '')
  }

  preguntar(){
    this.pregunta = this._servicioFamiliar.preguntarPorHijo()
  }

  // preguntar(){
  //   console.log(this.pregunta = this._servicioFamiliar.preguntarPorHijo())
  // }

  // mensajeRecibido:string = '';

  // //metodo que nos ayuda a cargar lo que nos 
  // //manda el hijo por parametro
  // recibirMensaje($event: string){
  //   this.mensajeRecibido = $event
  // }

  // //Contador
  // public valorContador:number = 0;

  // public aumentar(){
  //   this.valorContador++;
  // }

  // public disminuir(){
  //   this.valorContador--;
  // }
}
