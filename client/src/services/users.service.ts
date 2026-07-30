import HttpService from "@/core/http.service";

export default class UsersService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async getUserPersonal() {
    return this.http.service().get("users/user");
  }

  public async getUser(id: string) {
    return this.http.service().get(`users/${id}`);
  }

  public async updateUser(id: string, payload: any) {
    return this.http.service().put(`users/${id}`, payload);
  }
}
