import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TalkSubmission } from './talk-submission';

describe('TalkSubmission', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<TalkSubmission>>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TalkSubmission],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TalkSubmission);
    httpTestingController = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('starts with empty Signals and a disabled submit button', () => {
    expect(fixture.componentInstance.name()).toBe('');
    expect(fixture.componentInstance.email()).toBe('');
    expect(fixture.componentInstance.talkTitle()).toBe('');
    expect(fixture.componentInstance.isGDE()).toBeNull();
    expect(fixture.componentInstance.isSubmitting()).toBe(false);
    expect(submitButton().disabled).toBe(true);
  });

  it('enables submission when all fields are valid', () => {
    fillInValidForm();

    expect(submitButton().disabled).toBe(false);
    expect(submitButton().getAttribute('aria-disabled')).toBe('false');
  });

  it('disables the button while the proposal is being submitted', () => {
    fillInValidForm();
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.isSubmitting()).toBe(true);
    expect(submitButton().disabled).toBe(true);

    const request = httpTestingController.expectOne('/api/speakers');
    expect(request.request.method).toBe('POST');
    request.flush({
      id: 'speaker-1',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      talkTitle: 'Computing',
      isGDE: false,
    });
  });

  function fillInValidForm(): void {
    setInputValue('#speaker-name', 'Ada Lovelace');
    setInputValue('#speaker-email', 'ada@example.com');
    setInputValue('#talk-title', 'Computing');
    const gdeNo = fixture.nativeElement.querySelector<HTMLInputElement>('#gde-no');
    gdeNo.checked = true;
    gdeNo.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  function setInputValue(selector: string, value: string): void {
    const input = fixture.nativeElement.querySelector<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function submitButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('button[type="submit"]');
  }
});
