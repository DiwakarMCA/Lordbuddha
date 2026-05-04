import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})

export class NavbarComponent {
email: any;
isOpen = false;
isProgOpen = false;

  openDropdown() {
    this.isOpen = true;
  }
  closeDropdown() {
    this.isOpen = false;
  }
openProgDropdown() {
  this.isProgOpen = true;
}
closeProgDropdown() {
  this.isProgOpen = false;
}
 
}
