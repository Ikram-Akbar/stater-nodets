import { Request, Response, Router } from "express";
import { memberController } from "./member.controller";

const router = Router();

router.get("/",memberController.get_all_members);
router.get("/:id", memberController.get_single_member);
router.post("/",memberController.create_member);
router.put("/:id",memberController.update_member_by_id);
router.delete("/:id",memberController.delete_member_by_id);

export const memberRoutes = router;
