import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClienteService } from './cliente.service';
import { Cliente } from '../../interfaces/cliente.interface';
import { environment } from '../../../../../environments/environments';

describe('ClienteService', () => {
  let service: ClienteService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.urlApi}/clientes`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClienteService]
    });

    service = TestBed.inject(ClienteService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('#listarClientes', () => {
    it('deve retornar uma lista de clientes', () => {
      const mockClientes: Cliente[] = [
        { id: 1, nome: 'João', email: 'joao@email.com', telefone: '111111', cnpj: '123', dataCriacao: '2025-01-01', dataAtualizacao: '2025-01-01' },
        { id: 2, nome: 'Maria', email: 'maria@email.com', telefone: '222222', cnpj: '456', dataCriacao: '2025-01-02', dataAtualizacao: '2025-01-02' }
      ];

      service.listarClientes().subscribe(data => {
        expect(data).toEqual(mockClientes);
      });

      const req = httpMock.expectOne(`${apiUrl}/clientes`);
      expect(req.request.method).toBe('GET');
      req.flush(mockClientes);
    });
  });

  describe('#buscarClientePorId', () => {
    it('deve retornar um cliente pelo id', () => {
      const mockCliente: Cliente = { id: 1, nome: 'João', email: 'joao@email.com', telefone: '111111', cnpj: '123', dataCriacao: '2025-01-01', dataAtualizacao: '2025-01-01' };

      service.buscarClientePorId(1).subscribe(data => {
        expect(data).toEqual(mockCliente);
      });

      const req = httpMock.expectOne(`${apiUrl}/cliente/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockCliente);
    });
  });

  describe('#cadastrarCliente', () => {
    it('deve criar um novo cliente', () => {
      const newCliente: Cliente = { id: 3, nome: 'Ana', email: 'ana@email.com', telefone: '333333', cnpj: '789', dataCriacao: '2025-01-03', dataAtualizacao: '2025-01-03' };

      service.cadastrarCliente(newCliente).subscribe(data => {
        expect(data).toEqual(newCliente);
      });

      const req = httpMock.expectOne(`${apiUrl}/cliente`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newCliente);
      req.flush(newCliente);
    });
  });

  describe('#atualizarCliente', () => {
    it('deve atualizar um cliente existente', () => {
      const updatedCliente: Cliente = { id: 1, nome: 'João Atualizado', email: 'joao@email.com', telefone: '111111', cnpj: '123', dataCriacao: '2025-01-01', dataAtualizacao: '2025-01-05' };

      service.atualizarCliente(1, updatedCliente).subscribe(data => {
        expect(data).toEqual(updatedCliente);
      });

      const req = httpMock.expectOne(`${apiUrl}/cliente/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedCliente);
      req.flush(updatedCliente);
    });
  });

  describe('#deletarCliente', () => {
    it('deve deletar um cliente pelo id', () => {
      service.deletarCliente(1).subscribe(data => {
        expect(data).toBeNull();
      });

      const req = httpMock.expectOne(`${apiUrl}/cliente/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});
