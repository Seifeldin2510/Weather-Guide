import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class WeatherServiceService {
  cels:string = 'C'
  constructor(private http:HttpClient) { }

//Inputs: None
//Output: String containing the current degree (Celsius or Fahrenheit)
//Desc: changes the degree from Celsius to Fahrenheit or vice versa
change():string{
 if(this.cels === 'C')
    {
      this.cels = 'F';
    }
    else{
      this.cels='C';
    }
    return this.cels;
}

//Inputs: None
//Output: String containing the current degree (Celsius or Fahrenheit)
//Desc: gets the saved degree
getdegree():string{
      return this.cels;
}

//Inputs: None
//Output: observable object that contains all the city 
//Desc: sends a get request to backend to get all of the city
getAllCitys(): Observable<any> {
    return this.http.get<any>(
      `http://localhost:4454/forecast`
    );
  }



//Inputs:
// 1) Takes id of city
//Output: observable object that contains the city with id provided
//Desc: sends a get request to backend to get city with id provided 
getCity(id:number): Observable<any> {
    return this.http.get<any>(
      `http://localhost:4454/cityForecast/${id}`
    );
  }


}
