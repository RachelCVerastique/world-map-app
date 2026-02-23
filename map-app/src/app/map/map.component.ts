import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { WorldBankService, Country } from '../world-bank.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class MapComponent implements OnInit {
  countries: Country[] = [];
  loading = true;
  error = '';

  svgContent: SafeHtml = '';

  selectedTarget = '';
  hoverTarget = '';

  selectedCountryDetails: Country | null = null;

  private hoveredEl: Element | null = null;
  private selectedEl: Element | null = null;

  constructor(
    private wb: WorldBankService,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.loadCountries();
    this.loadSvg();
  }

  private loadCountries(): void {
    this.wb.getCountries().subscribe({
      next: (data) => {
        this.countries = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load countries.';
        this.loading = false;
      }
    });
  }

  private loadSvg(): void {
    this.http.get('assets/map-image.svg', { responseType: 'text' }).subscribe({
      next: (svgText) => {
        this.svgContent = this.sanitizer.bypassSecurityTrustHtml(svgText);
      },
      error: () => {
        this.error = 'Failed to load the map.';
      }
    });
  }

  onMapClick(event: MouseEvent): void {
    const el = this.getCountryElement(event.target as Element | null);
    if (!el) return;

    this.selectedEl?.classList.remove('selected');
    this.selectedEl = el;
    this.selectedEl.classList.add('selected');
    this.selectedEl.classList.remove('hovered');

    const { code, label } = this.getCodeAndLabel(el);
    this.selectedTarget = label;

    if (code) this.loadCountryDetails(code);
  }

  onMapHover(event: MouseEvent): void {
    const el = this.getCountryElement(event.target as Element | null);

    // If not on a country, clear hover highlight
    if (!el) return this.clearHover();

    // Remove old hover (but don't touch selected)
    if (this.hoveredEl && this.hoveredEl !== this.selectedEl) {
      this.hoveredEl.classList.remove('hovered');
    }

    this.hoveredEl = el;

    if (this.hoveredEl !== this.selectedEl) {
      this.hoveredEl.classList.add('hovered');
    }

    this.hoverTarget = this.getCodeAndLabel(el).label;
  }

  onMapLeave(): void {
    this.clearHover();
  }

  loadCountryDetails(code: string): void {
    this.wb.getCountryByCode(code).subscribe({
      next: (country) => (this.selectedCountryDetails = country),
      error: () => {
        this.error = 'Failed to load selected country details.';
        this.selectedCountryDetails = null;
      }
    });
  }

  private clearHover(): void {
    if (this.hoveredEl && this.hoveredEl !== this.selectedEl) {
      this.hoveredEl.classList.remove('hovered');
    }
    this.hoveredEl = null;
    this.hoverTarget = '';
  }

  private getCountryElement(target: Element | null): Element | null {
    return target?.closest('path, polygon, g') ?? null;
  }

  private getCodeAndLabel(el: Element): { code: string; label: string } {
    const code = el.getAttribute('id') || el.getAttribute('data-id') || '';
    const label =
      el.getAttribute('data-name') ||
      el.getAttribute('title') ||
      el.getAttribute('name') ||
      code ||
      el.tagName;

    return { code, label };
  }

}
