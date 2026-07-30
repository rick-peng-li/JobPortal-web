import HttpService from "@/core/http.service";

export default class CompaniesService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async getCompanies(params?: any) {
    return this.http.service().get("companies", params);
  }

  public async getCompany(id: string) {
    return this.http.service().get(`companies/${id}`);
  }

  public async createCompany(payload: any) {
    return this.http.service().post("companies", payload);
  }

  public async updateCompany(id: string, payload: any) {
    return this.http.service().put(`companies/${id}`, payload);
  }

  public async deleteCompany(id: string) {
    return this.http.service().delete(`companies/${id}`);
  }
}
