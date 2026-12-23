// Seeds made-up todos for the README demo GIF into $DEMO_HOME/acme-site/.tada.
// DEMO_HOME stands in for $HOME so the demo never touches real tada data.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { addDays, format } from "date-fns";
import { Store, addTodo, createProject } from "../../dist/core/index.js";

const demoHome = process.env.DEMO_HOME;
if (!demoHome || process.env.HOME !== demoHome) {
  console.error("Run with DEMO_HOME set to an empty dir and HOME=$DEMO_HOME");
  process.exit(1);
}

const projectDir = join(demoHome, "acme-site");
mkdirSync(projectDir, { recursive: true });
const store = await Store.init(projectDir);
const data = await store.load();

const day = (offset) => format(addDays(new Date(), offset), "yyyy-MM-dd");

addTodo(data, { title: "Reply to design review comments", tags: ["design"] });
addTodo(data, { title: "Renew domain name", deadline: day(3) });
addTodo(data, { title: "Book flights for offsite", tags: ["travel"] });

const launch = createProject(data, { title: "Launch v2 site" });
const hero = addTodo(data, {
  title: "Ship new hero section",
  projectId: launch.id,
  priority: "high",
  scheduledDate: day(0),
});
addTodo(data, { title: "Write headline copy", parentId: hero.id });
addTodo(data, { title: "Export hero images", parentId: hero.id });
addTodo(data, { title: "Fix mobile nav overflow", projectId: launch.id, tags: ["bug"] });
addTodo(data, { title: "Set up uptime alerts", projectId: launch.id, scheduledDate: day(2) });

const blog = createProject(data, { title: "Blog" });
addTodo(data, { title: "Draft post: why we rewrote the CLI", projectId: blog.id });
addTodo(data, { title: "Water the office plants", scheduledDate: day(0), tags: ["errand"] });

await store.save(data);
console.log(`Seeded ${data.todos.length} todos in ${store.rootPath}`);
