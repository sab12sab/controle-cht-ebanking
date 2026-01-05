import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { authorizationGuard } from './authorization.guard';

describe('authorizationGuard', () => {
  // CHANGEMENT ICI : wrapper la classe dans une fonction
  const executeGuard: CanActivateFn = (...guardParameters) => {
    // Obtenir une instance de la classe
    const guardInstance = TestBed.inject(authorizationGuard);
    // Appeler sa méthode canActivate
    return guardInstance.canActivate(...guardParameters);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        authorizationGuard, // Fournir la classe
        {
          provide: 'AuthService',
          useValue: { roles: ['USER'] }
        },
        {
          provide: 'Router',
          useValue: { navigateByUrl: () => {} }
        }
      ]
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeDefined();
  });
});
