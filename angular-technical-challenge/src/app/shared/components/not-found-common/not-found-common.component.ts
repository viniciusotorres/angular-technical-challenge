import {Component} from '@angular/core';
import {MatIcon} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";
import {Router} from "@angular/router";

@Component({
  selector: 'app-not-found-common',
  standalone: true,
  imports: [MatIcon, MatButtonModule],
  templateUrl: './not-found-common.component.html',
  styleUrl: './not-found-common.component.scss'
})
export class NotFoundCommonComponent {

  constructor(private router: Router) {
    ;
  }


  irParaClientes(): void {
    this.router.navigate(['/clientes']);
  }

}
