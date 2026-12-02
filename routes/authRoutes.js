import express from "express";
import * as authConroller from "../controllers/authControllers.js";

const router = express.Router();

router.post('/auth/register', authConroller.register);
router.post('/auth/login', authConroller.login);

export default router;