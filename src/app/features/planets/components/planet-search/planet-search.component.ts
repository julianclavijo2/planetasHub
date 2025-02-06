import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-planet-search',
  imports: [CommonModule],
  templateUrl: './planet-search.component.html',
  styleUrl: './planet-search.component.scss'
})
export class PlanetSearchComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter<string>();
  isFilterVisible = signal<boolean>(false);
  filterOptions = signal<{ [key: string]: boolean }>({}); 
  sortOrder = signal<string>('asc'); 
  @Output() itemsPerPageChange = new EventEmitter<number>();



  onInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.trim();
    this.searchChange.emit(input.value);


    if (value === '') {
      this.searchChange.emit(value);
    }
  }

  signalFilter() {
    this.isFilterVisible.set(!this.isFilterVisible());
  }

  onFilterChange(option: string, isChecked: boolean): void {
    const currentFilters = this.filterOptions();
    currentFilters[option] = isChecked;
    this.filterOptions.set(currentFilters);
  
  }


  sortPlanets(order: string): void {
    const newOrder = this.sortOrder() === 'asc' ? 'desc' : 'asc';
    this.sortOrder.set(newOrder);
    this.sortChange.emit(newOrder); 
  }

  setItemsPerPage(event: Event, items: number): void {
    this.itemsPerPageChange.emit(items); 
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.itemsPerPageChange.emit(items); 
    } else {
      this.itemsPerPageChange.emit(0); 
    }
  
  
  }



}
