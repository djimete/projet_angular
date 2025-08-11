import { Component } from '@angular/core';
import { withIncrementalHydration } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { EnteteComponent } from "./entete/entete.component";
import { PiedPageComponent } from "./pied-page/pied-page.component";
import { MenuComponent } from "./menu/menu.component";
import {DetailsProduitComponent} from './details-produit/details-produit.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EnteteComponent, PiedPageComponent, DetailsProduitComponent, MenuComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  ecole='ISEP Thies';
  departement_code='TIC';
  departement_nom="Technologies de l'Information et Communication";
  filiere_code='DBE';
  filiere_nom='Developpent Back-end';
  nbClick=0;

  withIncrementalHydration(){
    this.nbClick=this.nbClick+1;
  }
}
