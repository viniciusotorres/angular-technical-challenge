import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {ConfirmationDialogData} from "../../interfaces/confirmation-dialog.interface";
import {ConfirmationCommonComponent} from "../../components/confirmation-common/confirmation-common.component";
import {MatDialog} from "@angular/material/dialog";

@Injectable({
  providedIn: 'root'
})
export class ConfirmacaoService {
  constructor(private dialog: MatDialog) {}

  confirm(data: ConfirmationDialogData): Observable<boolean> {
    const dialogRef = this.dialog.open(ConfirmationCommonComponent, {
      width: '550px',
      maxWidth: '90vw',
      minWidth: '450px',
      maxHeight: '90vh',
      disableClose: true,
      panelClass: 'custom-dialog-container',
      data: data
    });

    return dialogRef.afterClosed();
  }

  confirmDelete(itemName: string = 'este item'): Observable<boolean> {
    return this.confirm({
      title: 'Confirmar Exclusão',
      message: `Tem certeza que deseja excluir ${itemName}? Esta ação não pode ser desfeita.`,
      confirmText: 'Excluir',
      cancelText: 'Cancelar',
      type: 'danger'
    });
  }

  confirmSave(message: string = 'Deseja salvar as alterações?'): Observable<boolean> {
    return this.confirm({
      title: 'Salvar Alterações',
      message: message,
      confirmText: 'Salvar',
      cancelText: 'Cancelar',
      type: 'success'
    });
  }

  confirmLogout(): Observable<boolean> {
    return this.confirm({
      title: 'Sair do Sistema',
      message: 'Tem certeza que deseja sair? Você será desconectado do sistema.',
      confirmText: 'Sair',
      cancelText: 'Cancelar',
      type: 'warning'
    });
  }
}
