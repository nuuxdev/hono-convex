// server.ts
import { Hono } from "hono";
import Tasks from "./pages/tasks";
import { client, api } from "./convexClient";

const app = new Hono();

app.get("/tasks", async (c) => {
  // Fetch tasks from Convex using the HTTP client
  const tasks = await client.query(api.tasks.get, {});

  // Render JSX with the fetched data
  return c.html(<Tasks tasks={tasks} />);
});

export default app;
