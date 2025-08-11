import { Routes } from '@angular/router';
import { DetailsProduitComponent } from './details-produit/details-produit.component';
import { AccueilComponent } from './accueil/accueil.component';


export const routes: Routes = [
  //{path: '', redirectTo: '/accueil', pathMatch: 'full'},

  {path: '', component:DetailsProduitComponent},
  {path: 'details-produit',component: DetailsProduitComponent},
  {path: 'accueil', component: AccueilComponent},
];
