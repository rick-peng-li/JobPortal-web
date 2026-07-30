import HttpService from "@/core/http.service";

export default class JobApplicationsService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async applyForJob(jobId: string) {
    return this.http.service().post(`job/${jobId}/apply`, {});
  }

  public async getJobApplications(jobId: string, params?: any) {
    return this.http.service().get(`job/${jobId}/applications`, params);
  }

  public async getUserApplications(params?: any) {
    return this.http.service().get("job/applications", params);
  }

  public async updateJobApplication(id: string, payload: any) {
    return this.http.service().put(`job/applications/${id}`, payload);
  }
}
