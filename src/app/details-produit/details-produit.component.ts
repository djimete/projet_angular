import { Component } from '@angular/core';
import { Produit } from '../modeles';
import {CurrencyPipe, NgForOf} from '@angular/common';

@Component({
  selector: 'app-details-produit',
  imports: [
    CurrencyPipe,
    NgForOf
  ],
  templateUrl: './details-produit.component.html',
  styleUrls: ['./details-produit.component.scss'] // Correction: styleUrls au pluriel
})
export class DetailsProduitComponent {
  produits: Produit[] = [
    {
      id: 1,
      nom: "Savon",
      description: "C'est un savon ordinaire",
      prixUnitaire: 23.45,
      image: "meta.jpg"
    },
    {
      id: 2,
      nom: "Shampoing",
      description: "Shampoing doux pour cheveux normaux",
      prixUnitaire: 45.00,
      image: "shampoing.jpg"
    },
    {
      id: 3,
      nom: "Dentifrice",
      description: "Dentifrice à la menthe fraîche",
      prixUnitaire: 12.99,
      image: "dentifrice.jpg"
    }
  ];
}
