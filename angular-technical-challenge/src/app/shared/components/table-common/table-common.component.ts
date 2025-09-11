import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  Input,
  ViewChild,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIcon } from "@angular/material/icon";
import { MatSort, MatSortModule } from "@angular/material/sort";

@Component({
  selector: 'app-table-common',
  standalone: true,
  imports: [MatTableModule, CommonModule, MatIcon, MatSortModule],
  templateUrl: './table-common.component.html',
  styleUrl: './table-common.component.scss'
})
export class TableCommonComponent implements AfterViewInit, OnChanges {
  @Input() displayedColumns: string[] = [];
  @Input() dataSource!: MatTableDataSource<any>;
  @Input() columnLabels: Record<string, string> = {};
  @Input() mainField: string = '';

  @Output() editarItem = new EventEmitter<any>();
  @Output() deletarItem = new EventEmitter<any>();
  @Output() detalharItem = new EventEmitter<any>();


  @ViewChild(MatSort) set matSort(sort: MatSort) {
    if (this.dataSource) {
      this.dataSource.sort = sort;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dataSource'] && this.dataSource && this.matSort) {
      this.dataSource.sort = this.matSort;
    }
  }

  ngAfterViewInit(): void {
    if (this.dataSource && this.matSort) {
      this.dataSource.sort = this.matSort;
    }
  }

  editar(element: any): void {
    this.editarItem.emit(element);
  }

  deletar(element: any): void {
    this.deletarItem.emit(element);
  }

  detalhar(element: any): void {
    this.detalharItem.emit(element);
  }

  getMainField(): string {
    if (this.mainField) {
      return this.mainField;
    }

    const possibleFields = ['nome', 'title', 'name', 'description'];
    for (const field of possibleFields) {
      if (this.displayedColumns.includes(field)) {
        return field;
      }
    }

    return this.displayedColumns.find(col => col !== 'id' && col !== 'acoes') || this.displayedColumns[0];
  }
}
