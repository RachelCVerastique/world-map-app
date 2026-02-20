import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorldBankService, Country } from '../world-bank.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements OnInit {
  countries: Country[] = [];
  loading = true;
  error = '';

  constructor(private wb: WorldBankService) {}

  ngOnInit(): void {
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
}
