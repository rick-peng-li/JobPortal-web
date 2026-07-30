import HttpService from "@/core/http.service";

export default class JobApplicationsService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async applyForJob(jobId: string): Promise<any> {
    return this.http.service().post<any, any>(`job/${jobId}/apply`, {});
  }

  public async getJobApplications(jobId: string, params?: any): Promise<any> {
    return this.http.service().get<any>(`job/${jobId}/applications`, params);
  }

  public async getUserApplications(params?: any): Promise<any> {
    return this.http.service().get<any>("job/applications", params);
  }

  public async updateJobApplication(id: string, payload: any): Promise<any> {
    return this.http.service().put<any, any>(`job/applications/${id}`, payload);
  }
}
