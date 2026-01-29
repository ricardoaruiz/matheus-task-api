import { FastifyInstance } from "fastify";
import { db } from "../../db/drizzle";
import { tasksTable } from "../../db/schema";

export const listTasksRoute = (fastify: FastifyInstance) => {
  fastify.get("/", async function (request, reply) {
    const tasks = await db.select().from(tasksTable);
    reply.send({ tasks });
  });
};
