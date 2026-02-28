import { Request, Response } from "express";
import User from "../models/User";
import { response } from "../utils/responseHandler";
import crypto from "crypto";

import {
  resetPasswordLinkToEmail,
  sendVerificationEmail,
} from "../config/emailConfig";
import { generateToken } from "../utils/ghenerateToken";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, agreeTerms } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return response(res, 400, "User already exists");
    }
    const verificationToken = crypto.randomBytes(20).toString("hex");
    const user = new User({
      name,
      email,
      password,
      agreeTerms,
      verificationToken,
    });
    await user.save();
    const result = await sendVerificationEmail(user.email, verificationToken);

    return response(
      res,
      200,
      "User Registration sucessfull, Please check your email to verify your account",
    );
  } catch (error) {
    console.log(error);
    return response(res, 500, "Internal Server Error");
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const token = req.params;
    console.log(token);
    const user = await User.findOne({ verificationToken: token });
    if (!user) {
      return response(res, 400, "Invalid Token");
    }
    user.isVerified = true;
    user.verificationToken = undefined;

    const accessToken = generateToken(user);
    res.cookie("access_token", accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    await user.save();
    return response(res, 200, "Email is verified successfully");
  } catch (error) {
    console.log(error);
    return response(res, 500, "Internal Server Error");
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return response(res, 400, "Invalid email or password");
    }
    if (!user.isVerified) {
      return response(res, 400, "Please verify your email before login. ");
    }
    const accessToken = generateToken(user);
    res.cookie("access_token", accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return response(res, 200, "User logged in Successfully", {
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.log(error);
    return response(res, 500, "Internal Server Error");
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return response(res, 400, "No account found with this email id");
    }
    const resetPasswordToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpires = new Date(Date.now() + 360000);
    await user.save();

    await resetPasswordLinkToEmail(user.email, resetPasswordToken);

    return response(
      res,
      200,
      "Password reset link has been sent to registered email",
    );
  } catch (error) {
    console.log(error);
    return response(res, 500, "Internal Server Error");
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const token = req.params;
    const { newPassword } = req.body;
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      return response(res, 400, "Invalid or expired Token");
    }
    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();
    return response(res, 200, "your password is reset successfully");
  } catch (error) {
    console.log(error);
    return response(res, 500, "Internal Server Error");
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("access_token", {
      httpOnly: true,
    });
    return response(res, 200, "User logged out successfully");
  } catch (error) {
    return response(res, 500, "Internal Server Error");
  }
};

export const checkUserAuth = async (req: Request, res: Response) => {
  try {
    const userId = req?.id;
    if (!userId) {
      return response(res, 400, "Unauthenticated user, Please login");
    }
    const user = await User.findById(userId).select(
      "-password -resetPasswordToken -resetPasswordExpires -verificationToken",
    );
    if (!user) {
      return response(res, 403, "User not found");
    }
    return response(res, 201, "User retrieved successfully", user);
  } catch (error) {
    return response(res, 500, "Internal Server Error");
  }
};
