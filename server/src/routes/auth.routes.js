import express from "express";

import {
    registerUser,
    loginUser,
    getProfile,
    refreshAccessToken,
    // logoutUser,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.post("/refresh-token", refreshAccessToken);
// router.post("/logout", protect, logoutUser);

export default router;