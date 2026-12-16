import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ProductService } from './product';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getAll() appelle GET /api/products', () => {
    service.getAll().subscribe(data => expect(data.length).toBe(1));
    const req = http.expectOne('http://localhost:8080/api/products');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, name: 'Clavier', price: 150 }]);
  });

  it('update() appelle PUT /api/products/{id}', () => {
    service.update(3, { name: 'Écran', price: 900 }).subscribe();
    const req = http.expectOne('http://localhost:8080/api/products/3');
    expect(req.request.method).toBe('PUT');
    req.flush({ id: 3, name: 'Écran', price: 900 });
  });

  it('delete() appelle DELETE /api/products/{id}', () => {
    service.delete(2).subscribe();
    const req = http.expectOne('http://localhost:8080/api/products/2');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
