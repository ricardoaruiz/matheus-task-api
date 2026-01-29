import { FastifyInstance } from "fastify";
import { db } from "../../db/drizzle";
import { tasksTable } from "../../db/schema";

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export const createTasksRoute = (fastify: FastifyInstance) => {
  fastify.post("/", async (request, reply) => {
    const taskBody = request.body as Task;

    const taskToBeCreate = {
      title: taskBody.title,
      description: taskBody.description,
    };

    const createdTask = await db
      .insert(tasksTable)
      .values(taskToBeCreate)
      .returning();

    reply.status(201).send(createdTask);
  });
};
