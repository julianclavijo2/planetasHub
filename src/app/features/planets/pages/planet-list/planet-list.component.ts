import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanetSearchComponent } from '../../components/planet-search/planet-search.component';
import { PlanetService } from '../../../../core/services/planet.service';
import { HttpClient } from '@angular/common/http';
import { PlanetCardComponent } from '../../components/planet-card/planet-card.component';
import { PopupComponent } from "../../../../shared/components/popup/popup.component";
@Component({
  selector: 'app-planet-list',
  standalone: true,
  imports: [CommonModule, PlanetSearchComponent, PlanetCardComponent, PopupComponent],
  providers: [PlanetService],
  templateUrl: './planet-list.component.html',
  styleUrls: ['./planet-list.component.scss'],
})
export class PlanetListComponent implements OnInit {
  private planetService = inject(PlanetService);

  planets = signal<any[]>([]);
  filteredPlanets = signal<any[]>([]);
  isLoading = signal<boolean>(true);
  details = signal<boolean>(false);
  planetDetails = signal<any>(null);
  isPopupVisible = false;
  itemsPerPage = signal<number>(3); 

  sortOrder = signal<string>('asc');

  ngOnInit() {
    this.planetService.getPlanets().subscribe((data: any) => {
      this.planets.set(data);
      this.filteredPlanets.set(data);

      setTimeout(() => {
        this.isLoading.set(false);
      }, 3000);
    });

 
  }

  onSearch(searchTerm: string) {
    console.log(searchTerm.length);

    if (searchTerm === '') {
      this.planets.set([]);

    } else {
      const filtered = this.planets().filter(planet =>
        planet.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      this.planets.set(filtered);
    }

    if (searchTerm.length === 0) {
      this.planets.set(this.filteredPlanets());
    }
  }

  onPlanetClick(planetId: string) {
    this.isLoading.set(true);
    this.planetService.getPlanetById(planetId).subscribe((data: any) => {
      this.planetDetails.set(data);
      console.log(this.planetDetails());
      this.isLoading.set(false);
      this.details.set(data.hasOwnProperty('spanishName'));
    });

  }

  visiblechange() {
    this.details.set(false);
  }


  onSort(order: string) {
    this.sortOrder.set(order);
    this.sortPlanets(order);
  }

   sortPlanets(order: string) {
    console.log(order);
    const sorted = [...this.filteredPlanets()].sort((a, b) => {
      if (order === 'asc') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
    this.filteredPlanets.set(sorted);
    this.planets.set(sorted);
  } 

    
  onItemsPerPageChange(items: number) {
   
    if(items == 0) {
      this.itemsPerPage.set(8);
      this.paginatePlanets();
    }else {
      this.itemsPerPage.set(items);
      this.paginatePlanets();
    }
  
 
  }


  paginatePlanets() {
    const items = this.itemsPerPage();
    const paginated = this.filteredPlanets().slice(0, items);
    this.planets.set(paginated);
  }


}