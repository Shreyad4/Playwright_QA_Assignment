exports.UsersAPI = class UsersAPI {

  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://reqres.in';
  }

  async getUsers(page) {
    return await this.request.get(`${this.baseUrl}/api/users`, {
      params: { page }
    });
  }

  async createUser(userData) {
    return await this.request.post(`${this.baseUrl}/api/users`, {
      data: userData
    });
  }
}