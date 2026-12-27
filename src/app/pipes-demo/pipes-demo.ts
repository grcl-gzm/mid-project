import { Component } from '@angular/core';
import {
  AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
  LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe
} from '@angular/common';
import { Observable, interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
  imports: [AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
            LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})

export class PipesDemo {
  presentDate = new Date();

  // interval(1000) emits 0,1,2… every second; map() turns each tick into the current time
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));

  // curencyPipe
  price = 20000;

  // slicePipe
  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];

  // decimalPipe
  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;

  // more built-in pipes 
  passingRate = 0.8765;
  student = { name: 'juan dela cruz', course: 'BSIT', year: 3 };
  
}