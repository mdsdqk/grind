import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";

const app = new Hono();

const createAuthorSchema = z.object({
    name: z.string().min(1),
    birthday: z.coerce.date().optional()
});

const updateAuthorSchema = z.object({
    name: z.string().min(1).optional(),
    birthday: z.coerce.date().nullable().optional()
});

type Author = {
    id: string,
    name: string,
    birthday?: Date | null,
    deleted?: boolean
}

const authors: Author[] = [
    {
        "id": "1",
        "name": "Jack"
    },
    {
        "id": "2",
        "name": "Kyle"
    }
]

//c (param) is context
app.get("/", c => {
    return c.json(authors);
});

app.get("/:id", c => {
    const param = c.req.param("id");

    const author = (authors.find(x => x.id === param));

    if(!author) {
        return c.json({error: "Author not found"}, 404);
    }

    return c.json(author);
});



app.post("/", sValidator("json", createAuthorSchema), c => {
    const data = c.req.valid("json");

    const author = {
        id: crypto.randomUUID(),
        ...data
    };

    authors.push(author);

    return c.json(author, 200); 
});

app.put("/:id", sValidator("json", updateAuthorSchema), c => {
    const data = c.req.valid("json");
    const id = c.req.param("id");

    let author = authors.find(x => x.id === id);

    if(!author) {
        return c.json({"error": "Author not found"}, 404);
    }

    if(data.name) {
        author.name = data.name;
    }

    if(data.birthday) {
        author.birthday = data.birthday;
    }

    return c.json(author, 200);
})

app.delete("/:id", c => {
    const id = c.req.param("id");

    const idx = authors.findIndex(x => x.id === id);

    if(idx === -1) {
        return c.json({"error": "Author not found"}, 404);
    }

    authors.splice(idx, 1);

    return c.body(null, 204);
})


export default app;