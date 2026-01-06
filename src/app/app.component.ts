import { Component } from '@angular/core';
import { RoleService, Role } from './services/role.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'eventbooking';
  role$ = this.roleService.role$;

  constructor(private roleService: RoleService) {}
  
  setRole(role: Role) {
    this.roleService.setRole(role);
  }
}
