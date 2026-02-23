import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface Country {
  id: string;
  name: string;
  capitalCity: string;
  region: {id: string; value: string };
  incomeLevel: {id: string; value: string};
  latitude: string;
}

@Injectable({ providedIn: 'root' })
export class WorldBankService {
  constructor(private http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    const url = 'https://api.worldbank.org/v2/country?format=json&per_page=300';
    return this.http.get<any>(url).pipe(map(res => res[1] || []));
  }

  getCountryByCode(code: string): Observable<Country | null> {
    const clean = code.trim().toUpperCase();
    const url = `https://api.worldbank.org/v2/country/${clean}?format=json`;
    return this.http.get<any>(url).pipe(map(res => res[1]?.[0] || null));
  }
}
