export class Login {
    email: string;
    password: string;

    constructor() {
        this.email = '';
        this.password = '';
    }
}

export class Register {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    password: string;

    constructor() {
        this.firstName = '';
        this.lastName = '';
        this.phone = '';
        this.email = '';
        this.password = '';
    }
}

export class ServiceArea {
  zipCode!: string;
  deliveryRadius!: number;
  deliveryFee!: number;
}

export class Preferences {
  cuisineTypes!: string[];
  dietaryRestrictions!: string[];
  spiceLevel!: string;
}

export class RegisterSeller {
  email!: string;
  password!: string;
  firstName!: string;
  lastName!: string;
  phone!: string;
  businessName!: string;
  description!: string;
  specialities!: string[];
  experience!: number;
  serviceAreas!: ServiceArea[];
  preferences!: Preferences;
}
