import { Component, Output, EventEmitter, Input , OnInit } from '@angular/core';

@Component({
  selector: 'app-popup',
  imports: [],
  templateUrl: './popup.component.html',
  styleUrl: './popup.component.scss'
})
export class PopupComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Input() planetDetails: any;

  constructor() { }

  ngOnInit() {
    console.log(this.planetDetails);
   }

  closePopup(): void {
    this.close.emit();
  }
}
