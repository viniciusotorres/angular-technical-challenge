import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Cliente, ClienteFormData} from "../../interfaces/cliente.interface";
import {MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef} from "@angular/material/dialog";
import {MatIcon} from "@angular/material/icon";
import {MatError, MatFormField, MatHint, MatLabel} from "@angular/material/form-field";
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from "@angular/material/button";


@Component({
  selector: 'app-form-cliente',
  standalone: true,
  imports: [
    MatDialogContent,
    MatIcon,
    MatFormField,
    MatLabel,
    MatError,
    MatDialogActions,
    ReactiveFormsModule,
    MatHint,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './form-cliente.component.html',
  styleUrl: './form-cliente.component.scss'
})
export class FormClienteComponent implements OnInit {
  clienteForm!: FormGroup;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<FormClienteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ClienteFormData
  ) {
    this.isEdit = data?.isEdit || false;
    this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data?.cliente) {
      this.populateForm(this.data.cliente);
    }
  }

  private createForm(): void {
    this.clienteForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)]],
      cnpj: ['', [Validators.pattern(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/)]]
    });
  }

  private populateForm(cliente: Cliente): void {
    this.clienteForm.patchValue({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone,
      cnpj: cliente.cnpj
    });
  }

  formatTelefone(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');

    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else {
      value = value.replace(/^(\d{0,2})/, '($1');
    }

    input.value = value;
    this.clienteForm.get('telefone')?.setValue(value, { emitEvent: false });
  }

  formatCnpj(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    if (value.length > 14) {
      value = value.slice(0, 14);
    }
    value = value
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
    input.value = value;
    this.clienteForm.get('cnpj')?.setValue(value, {emitEvent: false});
  }

  getErrorMessage(fieldName: string): string {
    const field = this.clienteForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} é obrigatório`;
      }
      if (field.errors['email']) {
        return 'Digite um e-mail válido';
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} deve ter pelo menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldLabel(fieldName)} deve ter no máximo ${field.errors['maxlength'].requiredLength} caracteres`;
      }
      if (field.errors['pattern']) {
        if (fieldName === 'telefone') {
          return 'Formato válido: (11) 99999-9999';
        }
        if (fieldName === 'cnpj') {
          return 'Formato válido: 12.345.678/0001-90';
        }
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      nome: 'Nome',
      email: 'E-mail',
      telefone: 'Telefone',
      cnpj: 'CNPJ'
    };
    return labels[fieldName] || fieldName;
  }

  onSubmit(): void {
    if (this.clienteForm.valid) {
      const formValue = this.clienteForm.value;
      const cliente: Partial<Cliente> = {
        nome: formValue.nome,
        email: formValue.email,
        telefone: formValue.telefone,
        cnpj: formValue.cnpj || undefined
      };

      if (this.isEdit && this.data?.cliente) {
        cliente.id = this.data.cliente.id;
        cliente.dataCriacao = this.data.cliente.dataCriacao;
        cliente.dataAtualizacao = new Date().toISOString();
      } else {
        cliente.dataCriacao = new Date().toISOString();
        cliente.dataAtualizacao = new Date().toISOString();
      }

      this.dialogRef.close(cliente);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.clienteForm.controls).forEach(key => {
      const control = this.clienteForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
