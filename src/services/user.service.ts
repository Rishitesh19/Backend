export class UserService {
  getAllUsers() {
    return [{ id: '1', name: 'Sample User' }];
  }

  getUserById(id: string) {
    return { id, name: 'Sample User' };
  }
}
