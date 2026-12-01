import { Directive, ElementRef, Renderer2, OnInit, OnDestroy, Input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  // Optional inputs to customize the reveal behavior
  @Input() threshold: number = 0.1;
  @Input() rootMargin: string = '0px 0px -50px 0px';
  @Input() revealClass: string = 'revealed';

  private observer!: IntersectionObserver;

  constructor(private el: ElementRef, private renderer: Renderer2) {
    // Add initial class to hide the element before it scrolls into view
    this.renderer.addClass(this.el.nativeElement, 'scroll-reveal-hidden');
  }

  ngOnInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add the revealed class to trigger the CSS transition
            this.renderer.addClass(this.el.nativeElement, this.revealClass);

            // Unobserve after revealing so it only animates once (better performance)
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: this.threshold,
        rootMargin: this.rootMargin,
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
