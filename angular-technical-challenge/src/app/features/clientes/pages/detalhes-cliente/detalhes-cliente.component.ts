import {Component, Inject} from '@angular/core';
import {Cliente} from "../../interfaces/cliente.interface";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {MatCardModule} from "@angular/material/card";
import {MatButtonModule} from "@angular/material/button";
import {MatList, MatListItem} from "@angular/material/list";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-detalhes-cliente',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatListItem,
    MatList,
    CommonModule
  ],
  templateUrl: './detalhes-cliente.component.html',
  styleUrl: './detalhes-cliente.component.scss'
})
export class DetalhesClienteComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: Cliente,
              private dialogRef: MatDialogRef<DetalhesClienteComponent>
  ) {}


  close(): void {
    this.dialogRef.close();
  }
}
