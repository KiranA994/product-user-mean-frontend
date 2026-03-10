import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductsService } from './products.service';
import { Product } from '../models/product';

describe('ProductsService', () => {
  let service: ProductsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductsService],
    });

    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all products', () => {
    const mockProducts: Product[] = [
      { _id: '1', name: 'Product 1', price: 10, description: 'Desc 1' },
      { _id: '2', name: 'Product 2', price: 20, description: 'Desc 2' },
    ];

    service.getAllProducts().subscribe((products) => {
      expect(products).toEqual(mockProducts);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  it('should create a product', () => {
    const payload: Omit<Product, '_id'> = {
      name: 'New Product',
      price: 50,
      description: 'New description',
    };

    const mockResponse: Product = { _id: '123', ...payload };

    service.createProduct(payload).subscribe((product) => {
      expect(product).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/products');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);
    req.flush(mockResponse);
  });

  it('should update a product', () => {
    const id = '123';
    const payload: Product = {
      _id: id,
      name: 'Updated Product',
      price: 60,
      description: 'Updated description',
    };

    service.updateProduct(id, payload).subscribe((product) => {
      expect(product).toEqual(payload);
    });

    const req = httpMock.expectOne(`http://localhost:3000/api/products/${id}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(payload);
    req.flush(payload);
  });

  it('should delete a product', () => {
    const id = '123';

    service.deleteProduct(id).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne(`http://localhost:3000/api/products/${id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});

