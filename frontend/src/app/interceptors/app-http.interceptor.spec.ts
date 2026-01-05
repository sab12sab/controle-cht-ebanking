import { TestBed } from '@angular/core/testing';
import { appHttpInterceptor } from './app-http.interceptor';

describe('appHttpInterceptor', () => {
  let interceptor: appHttpInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    interceptor = TestBed.runInInjectionContext(() => new appHttpInterceptor({} as any));
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });
});
