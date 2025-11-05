import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hijo',
  templateUrl: './hijo.component.html',
  styleUrls: ['./hijo.component.css']
})
export class HijoComponent {
 
  @Output() mensajeDesdeHijo = new EventEmitter<string>();
  @Output() aumentarDesdeHijo = new EventEmitter<void>();
  @Output() disminuirDesdeHijo = new EventEmitter<void>();

  mensaje:string = ''

  enviarMensaje(){
    this.mensajeDesdeHijo.emit(this.mensaje)
  }

  public aumentar(){
    this.aumentarDesdeHijo.emit();
  }

  public disminuir(){
    this.disminuirDesdeHijo.emit();
  }

}
