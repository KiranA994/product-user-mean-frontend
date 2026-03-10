import { TestBed } from '@angular/core/testing';
import { skip, take } from 'rxjs';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let getItemSpy: jasmine.Spy;
  let setItemSpy: jasmine.Spy;
  let removeItemSpy: jasmine.Spy;

  beforeEach(() => {
    getItemSpy = spyOn(localStorage, 'getItem').and.returnValue(null);
    setItemSpy = spyOn(localStorage, 'setItem');
    removeItemSpy = spyOn(localStorage, 'removeItem');

    TestBed.configureTestingModule({
      providers: [AuthService],
    });

    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should read token from localStorage', () => {
    getItemSpy.and.returnValue('test-token');

    expect(service.token).toBe('test-token');
    expect(getItemSpy).toHaveBeenCalledWith('token');
  });

  it('should emit logged in state when setting token', (done) => {
    service.isLoggedIn$.subscribe((isLoggedIn) => {
      if (isLoggedIn) {
        done();
      }
    });

    service.setToken('abc123');

    expect(setItemSpy).toHaveBeenCalledWith('token', 'abc123');
  });

  it('should clear token and emit logged out state on logout', (done) => {
    // start from logged-in state
    service.setToken('abc123');

    service.isLoggedIn$
      .pipe(skip(1), take(1))
      .subscribe((isLoggedIn) => {
        expect(isLoggedIn).toBeFalse();
        expect(removeItemSpy).toHaveBeenCalledWith('token');
        done();
      });

    service.logout();
  });
});

