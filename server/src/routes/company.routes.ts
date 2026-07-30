import { Router } from "express";
import CompanyController from "../controllers/company.controller";
import { asyncWrapper } from "../helpers/async-wrapper";

export default class CompanyRoutes {
  public router: Router;

  constructor() {
    this.router = Router();
    this.routes();
  }

  private routes() {
    this.router.get("/", asyncWrapper(CompanyController.getCompanies));
    this.router.post("/", asyncWrapper(CompanyController.createCompany));
    this.router.get("/:id", asyncWrapper(CompanyController.getCompany));
    this.router.put("/:id", asyncWrapper(CompanyController.updateCompany));
    this.router.delete("/:id", asyncWrapper(CompanyController.deleteCompany));
  }
}
