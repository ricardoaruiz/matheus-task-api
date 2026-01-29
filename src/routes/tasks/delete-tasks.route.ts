import { FastifyInstance } from "fastify";
import { db } from "../../db/drizzle";
import { tasksTable } from "../../db/schema";
import { eq } from "drizzle-orm";

export const deleteTasksRoute = (fastify: FastifyInstance) => {
  fastify.delete("/:id", async (request, reply) => {
    const params = request.params as { id: number };
    const taskId = Number(params.id);

    const deletedTask = await db
      .delete(tasksTable)
      .where(eq(tasksTable.id, taskId))
      .returning();

    if (!deletedTask.length) {
      return reply.status(404).send();
    }

    reply.status(204).send();
  });
};
