import { IAuth } from '../interfaces/IAuth';

export class AuthService {
  login(payload: IAuth) {
    return { message: 'Login payload received', payload };
  }

  register(payload: IAuth) {
    return { message: 'Register payload received', payload };
  }
}
