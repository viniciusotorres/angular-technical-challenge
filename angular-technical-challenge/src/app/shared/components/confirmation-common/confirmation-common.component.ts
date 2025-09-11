import {Component, Inject} from '@angular/core';
import {MatIcon} from "@angular/material/icon";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {ConfirmationDialogData} from "../../interfaces/confirmation-dialog.interface";
import {MatButton} from "@angular/material/button";
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-confirmation-common',
  standalone: true,
  imports: [
    MatIcon,
    MatButton,
    NgClass
  ],
  templateUrl: './confirmation-common.component.html',
  styleUrl: './confirmation-common.component.scss'
})
export class ConfirmationCommonComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmationCommonComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmationDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  getIcon(): string {
    switch (this.data.type) {
      case 'warning':
        return 'warning';
      case 'danger':
        return 'error';
      case 'success':
        return 'check_circle';
      case 'info':
      default:
        return 'info';
    }
  }

  getButtonColor(): string {
    switch (this.data.type) {
      case 'danger':
        return 'warn';
      case 'success':
        return 'primary';
      case 'warning':
      case 'info':
      default:
        return 'primary';
    }
  }
}
