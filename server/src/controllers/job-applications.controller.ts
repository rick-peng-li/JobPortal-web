import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import JobPostActivity from "../models/job/job_post_activity.model";
import JobPost from "../models/job/job_post.model";
import { ApiError } from "../errors/ApiError";
import { BadRequestError } from "../errors/BadRequestError";

export default class JobApplicationsController {
  public static async applyForJob(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const user = req.user as any;

      // Check if job exists
      const job = await JobPost.findById(id);
      if (!job) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", []);
      }

      if (!job.is_active) {
        throw new BadRequestError("Job is no longer active", []);
      }

      // Check if user has already applied
      const existingApplication = await JobPostActivity.findOne({
        user_account_id: user._id,
        job_post_id: id,
      });

      if (existingApplication) {
        throw new BadRequestError(
          "You have already applied for this job",
          []
        );
      }

      const application = new JobPostActivity({
        user_account_id: user._id,
        job_post_id: id,
        apply_date: new Date(),
      });

      await application.save();

      res.status(StatusCodes.CREATED).json({
        message: "Job application submitted successfully",
        application,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async getJobApplications(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const { page = 1, limit = 10 } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      // Check if job exists
      const job = await JobPost.findById(id);
      if (!job) {
        throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", []);
      }

      const applications = await JobPostActivity.find({ job_post_id: id })
        .populate("user_account_id", "email")
        .sort({ apply_date: -1 })
        .skip(skip)
        .limit(Number(limit));

      const total = await JobPostActivity.countDocuments({ job_post_id: id });

      res.status(StatusCodes.OK).json({
        applications,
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

  public static async getUserApplications(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as any;
      const { page = 1, limit = 10 } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      const applications = await JobPostActivity.find({
        user_account_id: user._id,
      })
        .populate({
          path: "job_post_id",
          populate: [
            { path: "company_id", select: "company_name" },
            { path: "job_type_id", select: "job_type" },
            { path: "job_location_id", select: "city state country" },
          ],
        })
        .sort({ apply_date: -1 })
        .skip(skip)
        .limit(Number(limit));

      const total = await JobPostActivity.countDocuments({
        user_account_id: user._id,
      });

      res.status(StatusCodes.OK).json({
        applications,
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

  public static async updateJobApplication(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const user = req.user as any;
      const payload = req.body;

      const application = await JobPostActivity.findById(id);

      if (!application) {
        throw new ApiError(
          StatusCodes.NOT_FOUND,
          "Job application not found",
          []
        );
      }

      // Only allow users to update their own applications
      if (String(application.user_account_id) !== String(user._id)) {
        throw new ApiError(
          StatusCodes.FORBIDDEN,
          "You are not authorized to update this application",
          []
        );
      }

      const allowedFields = ["apply_date"];
      const updateData: any = {};

      for (const field of allowedFields) {
        if (payload[field] !== undefined) {
          updateData[field] = payload[field];
        }
      }

      if (Object.keys(updateData).length === 0) {
        throw new BadRequestError("No valid fields to update", []);
      }

      const updatedApplication = await JobPostActivity.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      );

      res.status(StatusCodes.OK).json({
        message: "Job application updated successfully",
        application: updatedApplication,
      });
    } catch (error) {
      throw error;
    }
  }
}
