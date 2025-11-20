import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  section: 'available' | 'bookings' | null = null;
  bookedCars: any[] = [];

  // List of cars
  cars = [
    {
      name: 'Tesla Model S',
      type: 'Electric Sedan',
      price: 12000,
      img: 'assets/tesla.jpg'
    },
    {
      name: 'BMW X5',
      type: 'Luxury SUV',
      price: 10000,
      img: 'assets/bmw.jpg'
    },
    {
      name: 'Toyota Fortuner',
      type: 'SUV',
      price: 8000,
      img: 'assets/fortuner.jpg'
    },
    {
      name: 'Honda City',
      type: 'Sedan',
      price: 5000,
      img: 'assets/honda.jpg'
    }
  ];

  goToSection(section: 'available' | 'bookings') {
    this.section = section;
  }

  bookCar(car: any) {
    if (!this.bookedCars.includes(car)) {
      this.bookedCars.push(car);
      alert(`${car.name} booked successfully!`);
    } else {
      alert(`${car.name} is already booked.`);
    }
  }

  logout() {
    alert('You have logged out!');
    window.location.href = '/login';
  }
}
