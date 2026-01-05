import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { AuthenticationGuard } from './authentication.guard';

describe('authenticationGuard', () => {
  let guard: AuthenticationGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthenticationGuard]
    });
    guard = TestBed.inject(AuthenticationGuard); // Angular injecte les dépendances
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  // Exemple simple pour un test de canActivate
  it('should call canActivate', () => {
    const route = {} as any;
    const state = {} as any;
    const result = guard.canActivate(route, state);
    expect(result).toBeDefined();
  });
});
