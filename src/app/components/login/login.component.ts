import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Login, Register, RegisterSeller } from '../../models/classes/auth-form';
import { AuthService } from '../../services/auth.service';
import { MatOptionModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { APIResponse } from '../../models/interfaces/APIResponse.interface';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule,
    MatIconModule,
    ReactiveFormsModule,
    MatOptionModule,
    MatCheckboxModule,
    MatSelectModule,
    MatDialogModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  isLoginPage: boolean = true;
  isSellerPage: boolean = false;
  loginData: Login = new Login();
  registerData: Register = new Register();
  registerSellerData: RegisterSeller = new RegisterSeller();
  loginForm: FormGroup;
  registerForm: FormGroup;
  registerSellerForm: FormGroup;

  hide = signal(true);
  authService: AuthService = inject(AuthService);
  router = inject(Router);

  specialityOptions = ['Catering', 'Meal Prep', 'Bakery'];
  cuisineOptions = ['Indian', 'Italian', 'Mexican'];
  dietOptions = ['Vegan', 'Gluten-Free', 'Nut-Free'];

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });

    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.nullValidator]],
      lastName: ['', [Validators.required, Validators.nullValidator]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });

    this.registerSellerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      businessName: ['', Validators.required],
      description: ['', Validators.required],
      specialities: this.fb.array([], Validators.required), // expects array of strings
      experience: ['', [Validators.required, Validators.min(0)]],

      serviceAreas: this.fb.array([
        this.fb.group({
          zipCode: ['', Validators.required],
          deliveryRadius: ['', [Validators.required, Validators.min(1)]],
          deliveryFee: ['', [Validators.required, Validators.min(0)]]
        })
      ]),

      preferences: this.fb.group({
        cuisineTypes: this.fb.array([], Validators.required), // expects array of strings
        dietaryRestrictions: this.fb.array([], Validators.required), // array
        spiceLevel: ['', Validators.required]
      })
    });
  }

  onSubmit() {
    if (this.isLoginPage && this.loginForm.valid){
      this.loginData = { ...this.loginForm.value };
      this.login();
    }
    else if (!this.isLoginPage && this.registerForm.valid){
      this.registerData = { ...this.registerForm.value };
      this.register();
    }
  }

  createSeller() {
    if (this.isSellerPage && this.registerSellerForm.valid){
      this.registerSellerData = { ...this.registerSellerForm.value };
      
      this.registerSeller();
    }
  }

  login() {
    this.authService.login(this.loginData).subscribe(() => {
      this.router.navigateByUrl('home');
    });
  }

  register() {
    this.authService.register(this.registerData).subscribe((response: APIResponse) => {
      if (response.success){
        this.loginData.email = this.registerData.email;
        this.loginData.password = this.registerData.password;
        this.login();
      }
    });
  }

  registerSeller() {
    this.authService.registerSeller(this.registerSellerData).subscribe((response: APIResponse) => {
      if (response.success){
        this.loginData.email = this.registerData.email;
        this.loginData.password = this.registerData.password;
        this.login();
      }
    });
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  
  get serviceAreas(): FormArray {
    return this.registerSellerForm.get('serviceAreas') as FormArray;
  }

  createServiceArea(): FormGroup {
    return this.fb.group({
      zipCode: ['', Validators.required],
      deliveryRadius: ['', Validators.required],
      deliveryFee: ['', Validators.required]
    });
  }

  addServiceArea(): void {
    this.serviceAreas.push(this.createServiceArea());
  }

  removeServiceArea(index: number): void {
    if (this.serviceAreas.length > 1) {
      this.serviceAreas.removeAt(index);
    }
  }

  toggleSpecialty(spec: string, isChecked: boolean): void {
    const control = this.registerSellerForm.get('specialities') as FormArray;
    isChecked ? control.push(new FormControl(spec)) : this.removeControlValue(control, spec);
  }

  toggleCuisine(cuisine: string, isChecked: boolean): void {
    const control = this.registerSellerForm.get('preferences.cuisineTypes') as FormArray;
    isChecked ? control.push(new FormControl(cuisine)) : this.removeControlValue(control, cuisine);
  }

  toggleDiet(diet: string, isChecked: boolean): void {
    const control = this.registerSellerForm.get('preferences.dietaryRestrictions') as FormArray;
    isChecked ? control.push(new FormControl(diet)) : this.removeControlValue(control, diet);
  }

  private removeControlValue(array: FormArray, value: string): void {
    const index = array.controls.findIndex(x => x.value === value);
    if (index !== -1) {
      array.removeAt(index);
    }
  }

  isChecked(formArrayName: string, value: string): boolean {
    const formArray = this.registerSellerForm.get(formArrayName) as FormArray;
    return formArray?.value.includes(value);
  }

  navigateToLogin() {
  this.isLoginPage = true;
  this.isSellerPage = false;
}
}
