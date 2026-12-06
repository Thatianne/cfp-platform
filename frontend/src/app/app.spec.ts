import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appRoutes } from './app.routes';

describe('App routes', () => {
  it('opens the talk submission form from the root URL', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter(appRoutes)],
    });

    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Envie sua proposta de palestra',
    );
  });
});
