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

type CountriesResponse = [
  {page: number; pages: number; per_page: string; total: number},
  Country[]
];

@Injectable({
  providedIn: 'root'
})
export class WorldBankService {
  private url = 'https://api.worldbank.org/v2/country?format=json&per_page=300';
  constructor(private http: HttpClient) { }

  getCountries(): Observable<Country[]> {
    return this.http.get<CountriesResponse>(this.url).pipe(
      map(res => res[1] ?? [])
    );
  }
}
