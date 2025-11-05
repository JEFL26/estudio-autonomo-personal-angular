import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicioFamiliarService {

  hermanoGrande?:string;
  hermanoPequeño?:string;

  // hermano grande
  getHermanoGrande():string{
    return this.hermanoGrande || ''
  }

  setHermanoGrande(grande: string){
    this.hermanoGrande = grande;
  }

  //hermano pequeño
  getHermanoPequeño():string{
    return this.hermanoPequeño || ''
  }

  setHermanoPequeño(grande: string){
    this.hermanoPequeño = grande;
  }


  //funcion que retorna un saludo por consola(string)
  saludar(hermano: string){
    console.log(`Hola ${hermano}`);
  }

  // funcion que retorna un string
  preguntarPorHijo():string{
    return '¿Como esta tu hijo?';
  }



  constructor() { }
}
