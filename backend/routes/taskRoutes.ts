import express, { Response } from "express";
import supabase from "../config/supabase";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";

const router = express.Router();

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get user tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *   post:
 *     summary: Create task
 *     tags: [Tasks]
 */

// CREATE
router.post("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title required" });
  }
if (!req.user) {
  return res.status(401).json({ message: "Unauthorized" });
}
  const { data, error } = await supabase
    .from("tasks")
    .insert([{ title, user_id: req.user?.id }])
    .select();

  if (error) return res.status(500).json({ error });

  res.json(data);
});


router.get("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", req.user?.id);

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated
 *
 *   delete:
 *     summary: Delete task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 */


router.delete("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { data: task } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (!task) return res.status(404).json({ message: "Not found" });

  if (task.user_id !== req.user?.id && req.user?.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  await supabase.from("tasks").delete().eq("id", req.params.id);

  res.json({ message: "Deleted" });
});


router.put("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { title } = req.body;

  const { data: task } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (!task) return res.status(404).json({ message: "Not found" });

  if (task.user_id !== req.user?.id && req.user?.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({ title })
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ error });

  res.json(data);
});

export default router;