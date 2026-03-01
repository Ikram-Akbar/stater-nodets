import { Request, Response } from "express";
import { memberService } from "./member.service";

const get_all_members = async (_req: Request, res: Response) => {
  try {
    const result = await memberService.getMembers();
    res.json({
      success: true,
      message: "Members fetched successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
const get_single_member = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await memberService.getMemberById(id as string);
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Member not found" });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const create_member = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  console.log({
    name,
    email,
    password,
  });

  try {
    const result = await memberService.createMember(name, email, password);
    res.status(201).json({
      success: true,
      message: "Member created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const update_member_by_id = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const id = req.params.id;

  try {
    const result = await memberService.updateMemberById(
      name,
      email,
      id as string,
    );

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Member not found" });
    }

    res.json({
      success: true,
      message: "Member updated",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
const delete_member_by_id = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await memberService.deleteMemberById(id as string);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Member not found" });
    }

    res.json({ success: true, message: "Member deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const memberController = {
  get_all_members,
  get_single_member,
  create_member,
  update_member_by_id,
  delete_member_by_id,
};
