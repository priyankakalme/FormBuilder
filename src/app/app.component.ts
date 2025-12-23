import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // title = 'FormBuilder';
  title = 'routing';
  router: any;

  renderBoot(boot:string){
this.router.navigate([boot]);
  }
  renderFormBuilder(formBuilder:string){
this.router.navigate([formBuilder]);

  }
}
