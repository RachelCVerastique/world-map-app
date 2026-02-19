import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from "@angular/common";
import { WorldBankService, Country } from "./world-bank.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit{
  title = 'map-app';
  countries: Country[] = [];
  loading = true;
  error = '';

  constructor(private wb: WorldBankService) {
  }

  ngOnInit() {
    this.wb.getCountries().subscribe({
      next: (data) => {
        this.countries = data.slice(0, 20);
        this.loading = false;
      },
      error:() => {
        this.error = 'Failed to load countries.';
        this.loading = false;
      }
    });
  }
}
