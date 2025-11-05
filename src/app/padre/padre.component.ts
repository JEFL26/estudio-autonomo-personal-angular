import { Component } from '@angular/core';

@Component({
  selector: 'app-padre',
  templateUrl: './padre.component.html',
  styleUrls: ['./padre.component.css']
})
export class PadreComponent {

  mensajeRecibido:string = '';

  //metodo que nos ayuda a cargar lo que nos 
  //manda el hijo por parametro
  recibirMensaje($event: string){
    this.mensajeRecibido = $event
  }

  //Contador
  public valorContador:number = 0;

  public aumentar(){
    this.valorContador++;
  }

  public disminuir(){
    this.valorContador--;
  }
}
