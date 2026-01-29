import { FastifyInstance } from "fastify";
import { tasksRoutes } from "./tasks";

export const routes = (fastify: FastifyInstance) => {
  fastify.register(tasksRoutes, { prefix: "/tasks" });
};
