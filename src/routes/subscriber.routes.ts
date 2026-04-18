import { Router } from "express";
import { getSubscribers, subscribe } from "../controllers/subscriber.controller";

const router = Router();

router.post("/", subscribe);
router.get("/", getSubscribers); 

export default router;