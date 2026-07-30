import HttpService from "@/core/http.service";

export interface JobListResponse {
  jobs: any[];
  pagination: {
    current: number;
    total: number;
    count: number;
  };
}

export interface JobDetailResponse {
  job: any;
}

export default class JobsService {
  private http: HttpService;

  constructor() {
    this.http = new HttpService();
  }

  public async getJobs(params?: any): Promise<JobListResponse> {
    return this.http.service().get<JobListResponse>("jobs", params);
  }

  public async getJob(id: string): Promise<JobDetailResponse> {
    return this.http.service().get<JobDetailResponse>(`jobs/${id}`);
  }

  public async createJob(payload: any): Promise<any> {
    return this.http.service().post<any, any>("jobs", payload);
  }

  public async updateJob(id: string, payload: any): Promise<any> {
    return this.http.service().put<any, any>(`jobs/${id}`, payload);
  }

  public async deleteJob(id: string): Promise<any> {
    return this.http.service().delete<any>(`jobs/${id}`);
  }
}
