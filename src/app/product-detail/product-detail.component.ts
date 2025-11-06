import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {

  product?: string = '';
  color?: string = '';

  //inyeccion de ActivatedRoute como dependencia en el componente.
  constructor(private _route: ActivatedRoute){

  }
  ngOnInit(): void {
    this._route.params.subscribe(params => {
      this.product = params['productId'];
      this.color = params['category'];
    })
  }
}
