import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonImg } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { Fotos } from '../services/fotos';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonImg, IonCard, IonRow, IonIcon, IonFab, IonHeader, IonToolbar, IonTitle, IonContent, IonFabButton, IonGrid, IonCol],
})
export class Tab1Page implements OnInit {
  constructor(
    public fotoService: Fotos
  ) {}

  async ngOnInit(){
    await this.fotoService.getFotos();
  }
}
