import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import JobPost from "../models/job/job_post.model";
import JobType from "../models/job/job_type.model";
import JobLocation from "../models/job/job_location.model";
import Company from "../models/company-profile/company.model";
import { ApiError } from "../errors/ApiError";
import { BadRequestError } from "../errors/BadRequestError";

export default class JobsController {
  public static async getJobs(req: Request, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 10, search, job_type, location } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      const query: any = { is_active: true };

      if (search) {
        query.$or = [
          { job_description: { $regex: search, $options: "i" } },
        ];
      }

      if (job_type) {
        const jobType = await JobType.findOne({ job_type: job_type });
        if (jobType) {
          query.job_type_id = jobType._id;
        }
      }

      if (location) {
        const locations = await JobLocation.find({
          $or: [
            { city: { $regex: location, $options: "i" } },
            { state: { $regex: location, $options: "i" } },
            { country: { $regex: location, $options: "i" } },
          ],
        });
        if (locations.length > 0) {
          query.job_location_id = { $in: locations.map((loc) => loc._id) };
        }
      }

      const jobs = await JobPost.find(query)
        .populate("posted_by", "email")
        .populate("job_type_id", "job_type")
        .populate("company_id", "company_name")
        .populate("job_location_id", "city state country")
        .sort({ created_date: -1 })
        .skip(skip)
        .limit(Number(limit));

      const total = await JobPost.countDocuments(query);

      res.status(StatusCodes.OK).json({
        jobs,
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

  public static async createJob(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as any;
      const payload = req.body;

      const { job_type_id, company_id, job_location_id } = payload;

      // Validate job type exists
      if (job_type_id) {
        const jobType = await JobType.findById(job_type_id);
        if (!jobType) {
          throw new BadRequestError("Job type not found", []);
        }
      }

      // Validate company exists
      if (company_id) {
        const company = await Company.findById(company_id);
        if (!company) {
          throw new BadRequestError("Company not found", []);
        }
      }

      // Validate job location exists
      if (job_location_id) {
        const jobLocation = await JobLocation.findById(job_location_id);
        if (!jobLocation) {
          throw new BadRequestError("Job location not found", []);
        }
      }

      const job = new JobPost({
        ...payload,
        posted_by: user._id,
        created_date: new Date(),
        is_active: true,
      });

      await job.save();

      res.status(StatusCodes.CREATED).json({
        message: "Job created successfully",
        job,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async getJob(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const job = await JobPost.findById(id)
        .populate("posted_by", "email")
        .populate("job_type_id", "job_type")
        .populate("company_id", "company_name profile_description")
        .populate("job_location_id", "city state country zip_code street_address");

      if (!job) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", []);
      }

      res.status(StatusCodes.OK).json({ job });
    } catch (error) {
      throw error;
    }
  }

  public static async updateJob(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.user as any;
      const payload = req.body;

      const job = await JobPost.findById(id);

      if (!job) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", []);
      }

      if (String(job.posted_by) !== String(user._id)) {
        throw new ApiError(
          StatusCodes.FORBIDDEN,
          "You are not authorized to update this job",
          []
        );
      }

      const updatedJob = await JobPost.findByIdAndUpdate(
        id,
        { $set: payload },
        { new: true }
      );

      res.status(StatusCodes.OK).json({
        message: "Job updated successfully",
        job: updatedJob,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async deleteJob(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.user as any;

      const job = await JobPost.findById(id);

      if (!job) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", []);
      }

      if (String(job.posted_by) !== String(user._id)) {
        throw new ApiError(
          StatusCodes.FORBIDDEN,
          "You are not authorized to delete this job",
          []
        );
      }

      await JobPost.findByIdAndUpdate(
        id,
        { $set: { is_active: false } },
        { new: true }
      );

      res.status(StatusCodes.OK).json({
        message: "Job deleted successfully",
      });
    } catch (error) {
      throw error;
    }
  }
}
