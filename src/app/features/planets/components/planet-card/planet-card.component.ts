
import { Component , Input , OnInit , Output, EventEmitter } from '@angular/core';
import { CommonModule   } from '@angular/common';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-planet-card',
  imports: [NgClass],
  providers: [CommonModule],
  templateUrl: './planet-card.component.html',
  styleUrl: './planet-card.component.scss'
})
export class PlanetCardComponent implements OnInit {
  @Input() planet: any;
  @Input() index: number = 0;
  @Output() idClick = new EventEmitter<string>();
  
  ngOnInit(): void {
  }

  onCardClick(): void {
    this.idClick.emit(this.planet.id);
  }
}
