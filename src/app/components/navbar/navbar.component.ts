import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [ ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})

export class NavbarComponent {
email: any;
isOpen = false;

  openDropdown() {
    this.isOpen = true;
  }
  closeDropdown() {
    this.isOpen = false;
  }

isProgOpen = false;

openProgDropdown() {
  this.isProgOpen = true;
}
closeProgDropdown() {
  this.isProgOpen = false;
}
 
}
