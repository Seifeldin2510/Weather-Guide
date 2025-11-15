import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { WeatherListComponent } from './components/weather-list/weather-list.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    {path: 'weather', component: WeatherListComponent},
    { path: '**', component: NotFoundComponent },
];
