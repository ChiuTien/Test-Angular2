import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //Test 1
  title="Test-Angular";
  mess="Bienvenu dans mon premier projet Angular";
  author="Mandresy";

  //Test 2
  nom="Chiu tien"
  isConnected=false;

  //Test 3
  courses = [
    { id: 1, name: 'Angular', difficulty: 'Moyen' },
    { id: 2, name: 'React', difficulty: 'Facile' },
    { id: 3, name: 'Vue', difficulty: 'Facile' }
  ];

  //Test 4
  clickCount = 0;
  message = "";
  //fonction appele quand on click sur le bouton
  handleClick() {
    this.clickCount++;
    this.message = "Vous avez clique "+this.clickCount+" fois !";
  }
  //fonction appelee quand on tape sur l'input
  handleKeyPress(event:any) {
    this.message = "Vous avez ecrit: "+event.target.value;
  }

  //Test 5
  userName = "";
}