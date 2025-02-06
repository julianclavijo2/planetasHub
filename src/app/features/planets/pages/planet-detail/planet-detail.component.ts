import { Component, OnInit } from '@angular/core';
// import { PlanetService } from '../../../core/services/planet.service';
import { ActivatedRoute } from '@angular/router';
// import { Planet } from '../../../shared/models/planet.model';

@Component({
  selector: 'app-planet-detail',
  standalone: true,
  // imports: [CommonModule],
  templateUrl: './planet-detail.component.html',
  styleUrls: ['./planet-detail.component.css'],
})
export class PlanetDetailComponent implements OnInit {
/*   planet = signal<Planet | null>(null);
  isFavorite = signal<boolean>(false); */

  constructor(
    private route: ActivatedRoute,
/*     private planetService: PlanetService */
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
/*     if (id) {
      this.planetService.getPlanetById(id).subscribe((data) => {
        this.planet.set(data);
        this.isFavorite.set(this.checkIfFavorite(data.id));
      }); 
    }*/
  }
/* 
  toggleFavorite() {
    if (this.planet()) {
      this.isFavorite.set(!this.isFavorite());
      this.updateFavorites(this.planet()!.id);
    }
  }

  private checkIfFavorite(id: string): boolean {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    return favorites.includes(id);
  }

  private updateFavorites(id: string) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (this.isFavorite()) {
      favorites.push(id);
    } else {
      favorites = favorites.filter((favId: string) => favId !== id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  } */
}
