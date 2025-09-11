import {Component, EventEmitter, OnDestroy, Output} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from "@angular/material/button";
import {MatIconModule} from "@angular/material/icon";
import {debounceTime, distinctUntilChanged, Subject} from "rxjs";

@Component({
  selector: 'app-filtro-clientes',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './filtro-clientes.component.html',
  styleUrl: './filtro-clientes.component.scss'
})
export class FiltroClientesComponent implements OnDestroy {
  @Output() filtrar = new EventEmitter<string>();
  @Output() limparFiltro = new EventEmitter<void>();

  termoFiltro: string = '';
  private searchSubject = new Subject<string>();


  constructor() {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(termo => {
        this.filtrar.emit(termo);
      });
  }

  aplicarFiltro(): void {
    this.filtrar.emit(this.termoFiltro);
  }

  aplicarFiltroTempo(): void {
    this.searchSubject.next(this.termoFiltro);
  }

  ngOnDestroy(): void {
    this.searchSubject.complete();
  }

}
