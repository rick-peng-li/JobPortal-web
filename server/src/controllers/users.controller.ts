import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import UserAccount from "../models/user/user-account.model";
import SeekerProfile from "../models/job-seeker-profile/seeker_profile.model";
import EducationDetail from "../models/job-seeker-profile/education_detail.model";
import ExperienceDetail from "../models/job-seeker-profile/experience_detail.model";
import { ApiError } from "../errors/ApiError";
import { BadRequestError } from "../errors/BadRequestError";

export default class UserController {
  public static async getUserPersonal(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.user as any;

      const userAccount = await UserAccount.findById(user._id).populate(
        "user_type_id",
        "user_type_name user_type_display_name"
      );

      if (!userAccount) {
        throw new ApiError(StatusCodes.NOT_FOUND, "User not found", []);
      }

      // Get seeker profile if exists
      const seekerProfile = await SeekerProfile.findOne({
        user_account_id: user._id,
      });

      // Get education details
      const educationDetails = await EducationDetail.find({
        user_account_id: user._id,
      });

      // Get experience details
      const experienceDetails = await ExperienceDetail.find({
        user_account_id: user._id,
      });

      res.status(StatusCodes.OK).json({
        user: userAccount,
        profile: seekerProfile || null,
        education: educationDetails,
        experience: experienceDetails,
      });
    } catch (error) {
      throw error;
    }
  }

  public static async getUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const userAccount = await UserAccount.findById(id).select("-password").populate(
        "user_type_id",
        "user_type_name user_type_display_name"
      );

      if (!userAccount) {
        throw new ApiError(StatusCodes.NOT_FOUND, "User not found", []);
      }

      res.status(StatusCodes.OK).json({ user: userAccount });
    } catch (error) {
      throw error;
    }
  }

  public static async updateUser(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { id } = req.params;
      const user = req.user as any;
      const payload = req.body;

      if (String(user._id) !== String(id)) {
        throw new ApiError(
          StatusCodes.FORBIDDEN,
          "You are not authorized to update this user",
          []
        );
      }

      const allowedFields = [
        "date_of_birth",
        "gender",
        "contact_number",
        "sms_notification_active",
        "email_notification_active",
        "user_image",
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

      const updatedUser = await UserAccount.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      ).select("-password");

      if (!updatedUser) {
        throw new ApiError(StatusCodes.NOT_FOUND, "User not found", []);
      }

      res.status(StatusCodes.OK).json({
        message: "User updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      throw error;
    }
  }
}
