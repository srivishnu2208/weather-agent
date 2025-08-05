import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  getWeather(country: string, region: string) {
    return this.http.post<any>('/api/weather-agent', { country, region });
  }
}