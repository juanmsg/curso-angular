import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { registrarTrackingTag } from '../store/destinos.actions';

@Directive({
  selector: '[appTrackClick]',
  standalone: true
})
export class TrackClickDirective implements OnInit, OnDestroy {
  @Input('appTrackClick') trackingTag = '';
  @Input() trackingTags = '';

  private el = inject(ElementRef<HTMLElement>);
  private store = inject(Store);
  private listener: ((event: MouseEvent) => void) | null = null;

  ngOnInit(): void {
    this.listener = () => {
      const attrTag = this.el.nativeElement.getAttribute('data-tracking-tag') ?? '';
      const attrTags = this.el.nativeElement.getAttribute('data-tracking-tags') ?? '';
      const raw = [this.trackingTag, this.trackingTags, attrTag, attrTags]
        .join(',')
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const uniqueTags = Array.from(new Set(raw));
      if (uniqueTags.length > 0) {
        this.store.dispatch(registrarTrackingTag({ tags: uniqueTags }));
      }
    };

    this.el.nativeElement.addEventListener('click', this.listener);
  }

  ngOnDestroy(): void {
    if (this.listener) {
      this.el.nativeElement.removeEventListener('click', this.listener);
      this.listener = null;
    }
  }
}
