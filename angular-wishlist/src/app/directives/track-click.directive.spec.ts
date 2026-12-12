import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { TrackClickDirective } from './track-click.directive';
import { registrarTrackingTag } from '../store/destinos.actions';

@Component({
  standalone: true,
  imports: [TrackClickDirective],
  template: `
    <button
      id="btn-test"
      [appTrackClick]="'tag-principal,tag-secundario'"
      data-tracking-tags="tag-extra"
    >
      Click aquí
    </button>
  `
})
class HostTestComponent {}

describe('TrackClickDirective', () => {
  let fixture: ComponentFixture<HostTestComponent>;
  let store: MockStore;
  let dispatchedActions: unknown[];

  beforeEach(async () => {
    dispatchedActions = [];

    await TestBed.configureTestingModule({
      imports: [HostTestComponent],
      providers: [provideMockStore()]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    store.dispatch = ((action: unknown) => {
      dispatchedActions.push(action);
    }) as MockStore['dispatch'];

    fixture = TestBed.createComponent(HostTestComponent);
    fixture.detectChanges();
  });

  it('should dispatch registrarTrackingTag with unique tags on click', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('#btn-test');
    button.click();

    expect(dispatchedActions).toContainEqual(
      registrarTrackingTag({
        tags: ['tag-principal', 'tag-secundario', 'tag-extra']
      })
    );
  });
});
