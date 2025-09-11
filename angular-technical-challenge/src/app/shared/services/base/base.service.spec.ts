import { TestBed } from '@angular/core/testing';

import { BaseService } from './base.service';
import {MockItem} from "./test/mock-item.interface";
import {HttpClientTestingModule, HttpTestingController} from "@angular/common/http/testing";
import {HttpClient} from "@angular/common/http";

describe('BaseService', () => {
  let service: BaseService<MockItem>;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:3000';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    const http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);

    service = new BaseService<MockItem>(http, apiUrl);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('#listar', () => {
    it('deve retornar uma lista de itens', () => {
      const mockData: MockItem[] = [
        { id: 1, nome: 'Item 1' },
        { id: 2, nome: 'Item 2' }
      ];

      service.listar('items').subscribe(data => {
        expect(data.length).toBe(2);
        expect(data).toEqual(mockData);
      });

      const req = httpMock.expectOne(`${apiUrl}/items`);
      expect(req.request.method).toBe('GET');
      req.flush(mockData);
    })
  })

  describe('#buscarPorId', () => {
    it('deve retornar um item por ID', () => {
      const mockItem: MockItem = { id: 1, nome: 'Item 1' };

      service.buscarPorId('items', 1).subscribe(data => {
        expect(data).toEqual(mockItem);
      });

      const req = httpMock.expectOne(`${apiUrl}/items/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockItem);
    });
  });

  describe('#cadastrar', () => {
    it('deve cadastrar um novo item', () => {
      const newItem: MockItem = { id: 3, nome: 'Item 3' };

      service.cadastrar('items', newItem).subscribe(data => {
        expect(data).toEqual(newItem);
      });

      const req = httpMock.expectOne(`${apiUrl}/items`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newItem);
      req.flush(newItem);
    });
  });

  describe('#atualizar', () => {
    it('deve atualizar um item existente', () => {
      const updatedItem: MockItem = { id: 1, nome: 'Item Atualizado' };

      service.atualizar('items', 1, updatedItem).subscribe(data => {
        expect(data).toEqual(updatedItem);
      });

      const req = httpMock.expectOne(`${apiUrl}/items/1`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedItem);
      req.flush(updatedItem);
    });
  });

  describe('#deletar', () => {
    it('deve deletar um item por ID', () => {
      service.deletar('items', 1).subscribe(data => {
        expect(data).toBeNull();
      });

      const req = httpMock.expectOne(`${apiUrl}/items/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

});
