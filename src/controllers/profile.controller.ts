import { Request, Response } from "express";
import fs from "fs";
import path from "path";

const { User } = require("../../models");

const getAvatarUrl = (req: Request, avatar: string | null) => {
  if (!avatar) return null;
  return `${req.protocol}://${req.get("host")}/uploads/avatars/${avatar}`;
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    return res.status(200).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        avatarUrl: getAvatarUrl(req, user.avatar),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { name, email } = req.body;

    if (!name && !email) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required",
      });
    }

    if (name && typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name must be a string",
      });
    }

    if (email && typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email must be a string",
      });
    }

    if (email) {
      const existingUser = await User.findOne({
        where: { email },
      });

      if (existingUser && existingUser.id !== user.id) {
        return res.status(400).json({
          success: false,
          message: "Email already in use",
        });
      }
    }

    if (name) user.name = name.trim();
    if (email) user.email = email.trim().toLowerCase();

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        avatarUrl: getAvatarUrl(req, user.avatar),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const uploadAvatar = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Avatar file is required",
      });
    }

    if (user.avatar) {
      const oldAvatarPath = path.join(process.cwd(), "uploads", "avatars", user.avatar);
      if (fs.existsSync(oldAvatarPath)) {
        fs.unlinkSync(oldAvatarPath);
      }
    }

    user.avatar = file.filename;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Avatar uploaded successfully",
      data: {
        avatar: user.avatar,
        avatarUrl: getAvatarUrl(req, user.avatar),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteAvatar = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    if (!user.avatar) {
      return res.status(400).json({
        success: false,
        message: "User does not have an avatar",
      });
    }

    const avatarPath = path.join(process.cwd(), "uploads", "avatars", user.avatar);

    if (fs.existsSync(avatarPath)) {
      fs.unlinkSync(avatarPath);
    }

    user.avatar = null;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Avatar deleted successfully",
      data: {
        avatar: null,
        avatarUrl: null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};