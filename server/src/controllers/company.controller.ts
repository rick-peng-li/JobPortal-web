import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import Company from "../models/company-profile/company.model";
import BusinessStream from "../models/company-profile/business_stream.model";
import { ApiError } from "../errors/ApiError";
import { BadRequestError } from "../errors/BadRequestError";

export default class CompanyController {
  public static async getCompanies(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { page = 1, limit = 10, search } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      const query: any = {};

      if (search) {
        query.$or = [
          { company_name: { $regex: search, $options: "i" } },
          { profile_description: { $regex: search, $options: "i" } },
        ];
      }

      const companies = await Company.find(query)
        .populate("business_stream_id", "business_stream_name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));

      const total = await Company.countDocuments(query);

      res.status(StatusCodes.OK).json({
        companies,
        pagination: {
          current: Number(page),
          total: Math.ceil(total / Number(limit)),
          count: total,
        },
      });
    } catch (error) {
      throw error;
    }
  }

  public static async createCompany(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const payload = req.body;
      const { business_stream_id } = payload;

      // Validate business stream exists
      if (business_stream_id) {
        const businessStream = await BusinessStream.findById(
          business_stream_id
        );
        if (!businessStream) {
          throw new BadRequestError("Business stream not found", []);
        }
      }

      const existingCompany = await Company.findOne({
        company_name: payload.company_name,
      });

      if (existingCompany) {
        throw new BadRequestError("Company already exists", []);
      }

      const company = new Company({
        ...payload,
        establishment_date: payload.establishment_date || new Date(),
      });

      await company.save();

      res.status(StatusCodes.CREATED).json({
        message: "Company created successfully",
        company,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async getCompany(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;

      const company = await Company.findById(id).populate(
        "business_stream_id",
        "business_stream_name"
      );

      if (!company) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Company not found", []);
      }

      res.status(StatusCodes.OK).json({ company });
    } catch (error) {
      throw error;
    }
  }

  public static async updateCompany(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const payload = req.body;

      const company = await Company.findById(id);

      if (!company) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Company not found", []);
      }

      if (payload.business_stream_id) {
        const businessStream = await BusinessStream.findById(
          payload.business_stream_id
        );
        if (!businessStream) {
          throw new BadRequestError("Business stream not found", []);
        }
      }

      const allowedFields = [
        "company_name",
        "profile_description",
        "business_stream_id",
        "establishment_date",
        "company_website_url",
      ];

      const updateData: any = {};
      for (const field of allowedFields) {
        if (payload[field] !== undefined) {
          updateData[field] = payload[field];
        }
      }

      if (Object.keys(updateData).length === 0) {
        throw new BadRequestError("No valid fields to update", []);
      }

      const updatedCompany = await Company.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      );

      res.status(StatusCodes.OK).json({
        message: "Company updated successfully",
        company: updatedCompany,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async deleteCompany(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;

      const company = await Company.findById(id);

      if (!company) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Company not found", []);
      }

      await Company.findByIdAndDelete(id);

      res.status(StatusCodes.OK).json({
        message: "Company deleted successfully",
      });
    } catch (error) {
      throw error;
    }
  }
}
