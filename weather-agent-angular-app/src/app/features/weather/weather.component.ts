import { Component } from '@angular/core';
import { WeatherService } from './weather.service';

@Component({
  selector: 'app-weather',
  template: `
    <input [(ngModel)]="country" placeholder="Enter country" />
    <input [(ngModel)]="region" placeholder="Enter region" />
    <button (click)="getWeather()">Get Weather</button>
    <div *ngIf="weather">
      <h3>{{ weather.summary }}</h3>
      <p>{{ weather.forecast }}</p>
    </div>
  `
})
export class WeatherComponent {
  country = '';
  region = '';
  weather: any;

  constructor(private weatherService: WeatherService) {}

  getWeather() {
    this.weatherService.getWeather(this.country, this.region).subscribe(data => {
      this.weather = data;
    });
  }
}