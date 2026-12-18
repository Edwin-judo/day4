import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})

export class products {
  cards: any[]=[];
items: any;
  constructor(private api_service: Api, private cdr: ChangeDetectorRef){}

  ngOnInit(){
    this.api_service.getproduct().subscribe((res:any)=>{

      this.cards = res;
      this.cdr.detectChanges()
      
    })
  }
}