import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { WeatherServiceService } from '../../service/weather-service.service';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-weather-list',
  imports: [NavbarComponent,CommonModule,MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule
],
  templateUrl: './weather-list.component.html',
  styleUrl: './weather-list.component.css',
})
export class WeatherListComponent {
allCitys: any[] = [];
allcitys: any[] =[];
index:number = 0;
  constructor(private weatherServ: WeatherServiceService) {
  }


  //Inputs: None
  //Output: returns the changed degree
  //Desc: gets the changed degree (Celsius or Fahrenheit)
  change():string{
    return this.weatherServ.getdegree();
  }


//Inputs: None
//Output: None
//Desc: gets the selected city and displays it only
searchCitys()
{
   const inputElement = (<HTMLInputElement>document.getElementById('search')).value;
   let id = -1
   if(inputElement === "")
   {
    this.allCitys = [];
    this.allCitys = this.allcitys;
    return 
  }
   for (let i: number = 0; i < this.allcitys.length; i++) 
   {
    if(this.allcitys[i].city.toLowerCase() === inputElement.toLowerCase())
    {
      id = this.allcitys[i].id;
      break;
    }
   }
   if(id == -1)
    {
      window.alert("There is no weather data for this city")
      return;
    }
    this.weatherServ.getCity(id).subscribe((response) => {
      this.allCitys = []
      this.allCitys.push(response)
    });
}


//Inputs: None
//Output: None
//Desc: gets the selected date then changes the index needed
dateSelect(){
  const inputElement = (<HTMLInputElement>document.getElementById('date')).value;
  let dates = inputElement.split("/");
  let date = dates[2] + '-' + dates[0] + '-' +dates[1]
  let id = -1
  for (let i: number = 0; i < this.allcitys[0].forecast.length; i++) 
   {
    if(this.allcitys[0].forecast[i].date === date)
    {
      id = i;
      break;
    }
   }
   if(id == -1)
   {
    window.alert("There is no weather data for this day")
    return
   }
   this.index = id
}

ngOnInit() {

    this.weatherServ.getAllCitys().subscribe((response) => {
      this.allCitys=response;
      this.allcitys = response;
      this.index = this.allCitys[0].forecast.length-1
    });
}
}
