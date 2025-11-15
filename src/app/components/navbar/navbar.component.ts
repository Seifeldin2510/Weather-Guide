import { Component } from '@angular/core';
import { WeatherServiceService } from '../../service/weather-service.service';
@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {

  cels:string = 'C'
constructor(private weatherServ: WeatherServiceService) {
  }

  //Inputs: None
  //Output: None
  //Desc: gets the changed degree (Celsius or Fahrenheit)
  getchange(){
    this.cels = this.weatherServ.change();
  }

}
