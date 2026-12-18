import { Routes } from '@angular/router';
import { Aboutus } from './aboutus/aboutus';
import { Home } from './home/home';
import { products } from './products/products';
import { SinglePage } from './single-page/single-page';

export const routes: Routes = [

    {path:"",component:Home},
    {path:"aboutus",component:Aboutus},

    {path:"products",component:products},

    {path :"products/:id",component: SinglePage},
];
