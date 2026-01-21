import { type Request, type Response } from "express";
import User from "../models/User.js";
import { type AuthRequest } from "../middleware/authMiddleware.js";

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
export const getProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const user = await User.findOne({ publicKey: req.user.id });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/update
// @access  Private
export const updateProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { username, email, avatarUrl, skills, hourlyRate, bio } = req.body;

    const user = await User.findOne({ publicKey: req.user.id });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    // Update fields if provided
    if (username) user.username = username;
    if (email) user.email = email;
    if (avatarUrl) user.avatarUrl = avatarUrl;
    if (skills) user.skills = skills;
    if (hourlyRate) user.hourlyRate = hourlyRate;
    // Note: 'bio' field is missing from User model. Suggest adding it or storing in description/extra field.
    // Assuming adding it to model or ignoring for now if adhering strictly to model.
    // Let's stick to the defined model for now, but I'll add a comment.
    // user.bio = bio;

    await user.save();

    res.status(200).json(user);
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
