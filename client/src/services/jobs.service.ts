import HttpService from "@/core/http.service";

export default class JobsService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async getJobs(params?: any) {
    return this.http.service().get("jobs", params);
  }

  public async getJob(id: string) {
    return this.http.service().get(`jobs/${id}`);
  }

  public async createJob(payload: any) {
    return this.http.service().post("jobs", payload);
  }

  public async updateJob(id: string, payload: any) {
    return this.http.service().put(`jobs/${id}`, payload);
  }

  public async deleteJob(id: string) {
    return this.http.service().delete(`jobs/${id}`);
  }
}
