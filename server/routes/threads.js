// ─────────────────────────────────────────────────────────────
// routes/threads.js
//
// These four handlers STILL use an in-memory array — restart the server and
// every thread is gone. Prisma is already connected (see server.js and
// prisma/client.js). YOUR TASK: replace each handler with a real Prisma query.
//
// Rules for every route:
//   • make the handler  async  and  await  the Prisma call
//   • wrap the body in  try/catch  and call  next(error)  on failure
//   • in write routes, convert the id:  parseInt(req.params.id)
//   • for create/update, pass an explicit  data  object — never  data: req.body
//
// When you are done, NO handler should reference the `threads` array below.
// ─────────────────────────────────────────────────────────────
import { Router } from "express";
import prisma from "../prisma/client.js"; // the singleton — already imported for you

const router = Router();

// GET /api/threads — return the whole list.
router.get("/", async (req, res, next) => {
  try {
    const threads = await prisma.thread.findMany();
    res.status(200).json(threads);
  } catch (error) {
    next(error);
  }
});

// POST /api/threads — create a thread from { title, body }.
router.post("/", async (req, res, next) => {
  try {
    const { title, body = "" } = req.body || {};
    const thread = await prisma.thread.create({
      data: { title, body },
    });
    res.status(201).json(thread);
  } catch (error) {
    next(error);
  }
});

// PUT /api/threads/:id — update title/body of one thread.
router.put("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { title, body } = req.body || {};
    const data = {};

    if (title !== undefined) data.title = title;
    if (body !== undefined) data.body = body;

    const thread = await prisma.thread.update({
      where: { id },
      data,
    });
    res.status(200).json(thread);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/threads/:id — remove one thread.
router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const deletedThread = await prisma.thread.delete({
      where: { id },
    });
    res.status(200).json(deletedThread);
  } catch (error) {
    next(error);
  }
});

export default router;
