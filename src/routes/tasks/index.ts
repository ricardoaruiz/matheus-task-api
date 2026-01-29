import { FastifyInstance } from "fastify";
import { createTasksRoute } from "./create-tasks.route";
import { listTasksRoute } from "./list-tasks.route";
import { deleteTasksRoute } from "./delete-tasks.route";
import { updateTaskRoute } from "./update-task.route";

export const tasksRoutes = (fastify: FastifyInstance) => {
  fastify.register(createTasksRoute);
  fastify.register(listTasksRoute);
  fastify.register(updateTaskRoute);
  fastify.register(deleteTasksRoute);
};
