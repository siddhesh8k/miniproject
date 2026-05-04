export default class User {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  getUsers() {
    // Logic to get users from database

    const users = new UserController(
      1,
      "John Doe",
      "john.doe@example.com",
      "password123",
    );
    return users;
  }

  addUser(user) {
    // Logic to add user to database
    return { id: 3, ...user };
  }

  confirmUser(userId) {
    // Logic to confirm user login
  }
}
