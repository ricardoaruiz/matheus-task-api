import { FastifyInstance } from "fastify";
import { db } from "../../db/drizzle";
import { tasksTable } from "../../db/schema";
import { eq } from "drizzle-orm";

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

type Params = {
  id: number;
};

export const updateTaskRoute = (fastify: FastifyInstance) => {
  fastify.put("/:id", async (request, reply) => {
    const taskBody = request.body as Task;
    const params = request.params as Params;
    const taskId = Number(params.id);

    let completed = 0;
    if (taskBody.completed) {
      completed = taskBody.completed ? 1 : 0;
    }

    const updatedTask = await db
      .update(tasksTable)
      .set({
        title: taskBody.title ?? undefined,
        description: taskBody.description ?? undefined,
        completed,
      })
      .where(eq(tasksTable.id, taskId))
      .returning();

    if (updatedTask.length === 0) {
      return reply.status(404).send();
    }

    reply.status(204).send();
  });
};
