import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";
import { db } from "../db/db.ts";
import { AuthorTable } from "../db/schema.ts";
import { eq } from "drizzle-orm";

const app = new Hono();

const createAuthorSchema = z.object({
    name: z.string().min(1),
    birthday: z.coerce.date().optional(),
});

const updateAuthorSchema = z.object({
    name: z.string().min(1).optional(),
    birthday: z.coerce.date().nullable().optional()
});

//c (param) is context
app.get("/", async c => {
    const authors = await db.query.AuthorTable.findMany();

    return c.json(authors);
});

app.get("/:id", async c => {
    const id = c.req.param("id");

    const author = await db.query.AuthorTable.findFirst({where: { id }})

    if(!author) {
        return c.json({error: "Author not found"}, 404);
    }

    return c.json(author);
});



app.post("/", sValidator("json", createAuthorSchema), async c => {
    const data = c.req.valid("json");

    const [author] = await db.insert(AuthorTable).values(data).returning();

    return c.json(author, 200); 
});

app.put("/:id", sValidator("json", updateAuthorSchema), async c => {
    const data = c.req.valid("json");
    const id = c.req.param("id");

    const [author] = await db.update(AuthorTable).set(data).where(eq(AuthorTable.id, id)).returning()

    if(!author) {
        return c.json({"error": "Author not found"}, 404);
    }

    return c.json(author, 200);
})

app.delete("/:id", async c => {
    const id = c.req.param("id");

    const [author] = await db.delete(AuthorTable).where(eq(AuthorTable.id, id)).returning();

    if(!author) {
        return c.json({"error": "Author not found"}, 404);
    }


    return c.body(null, 204);
})


export default app;