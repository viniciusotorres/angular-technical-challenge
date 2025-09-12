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
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-table-common',
  standalone: true,
  imports: [MatTableModule, CommonModule, MatIcon, MatSortModule, MatPaginatorModule, MatButtonModule],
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

  currentPageData: any[] = [];
  mobilePageIndex = 0;
  mobilePageSize = 5;
  isMobile = false;



  @ViewChild(MatPaginator) set matPaginator(paginator: MatPaginator) {
    if (this.dataSource) {
      this.dataSource.paginator = paginator;
      this.updateCurrentPageData();

      if (paginator) {
        paginator.page.subscribe(() => this.updateCurrentPageData());
      }
    }
  }

  @ViewChild(MatSort) set matSort(sort: MatSort) {
    if (this.dataSource) {
      this.dataSource.sort = sort;
    }
  }

  ngOnInit() {
    this.checkScreen();
    window.addEventListener('resize', this.checkScreen.bind(this));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dataSource'] && this.dataSource) {
      if (this.matSort && this.matPaginator) {
        this.dataSource.sort = this.matSort;
        this.dataSource.paginator = this.matPaginator;
      }
      this.updateCurrentPageData();
    }
  }

  ngAfterViewInit(): void {
    if (this.dataSource) {
      if (this.matSort && this.matPaginator) {
        this.dataSource.sort = this.matSort;
        this.dataSource.paginator = this.matPaginator;
      }
      this.updateCurrentPageData();
    }
  }

  updateCurrentPageData() {
    if (this.dataSource && this.dataSource.paginator) {
      const startIndex = this.dataSource.paginator.pageIndex * this.dataSource.paginator.pageSize;
      this.currentPageData = this.dataSource.data.slice(startIndex, startIndex + this.dataSource.paginator.pageSize);
    } else if (this.dataSource) {
      this.currentPageData = this.dataSource.data;
    } else {
      this.currentPageData = [];
    }
    console.log('Current Page Data:', this.currentPageData);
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

  get mobileTotalPages(): number {
    return Math.ceil(this.dataSource.data.length / this.mobilePageSize);
  }

  get mobileCurrentPageData(): any[] {
    const start = this.mobilePageIndex * this.mobilePageSize;
    return this.dataSource.data.slice(start, start + this.mobilePageSize);
  }

  goToMobilePage(page: number) {
    if (page >= 0 && page < this.mobileTotalPages) {
      this.mobilePageIndex = page;
      setTimeout(() => {
        const cards = document.querySelector('.cards-mobile');
        if (cards) cards.scrollIntoView({ behavior: 'smooth' });
      }, 0);
    }
  }

  nextMobilePage() {
    this.goToMobilePage(this.mobilePageIndex + 1);
  }

  prevMobilePage() {
    this.goToMobilePage(this.mobilePageIndex - 1);
  }

  checkScreen() {
    this.isMobile = window.innerWidth <= 900;
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.checkScreen.bind(this));
  }
}
