import React from "react";
import { Form, useLoaderData } from "react-router-dom";
import { prisma } from "~/utils/db.server";

export async function loader() {
    return await prisma.user.findMany();
}

export async function action({ request }: { request: Request }) {
    const formData = await request.formData();
    const actionType = formData.get("_action");

    if (actionType === "add") {
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;

        if (name && email) {
            await prisma.user.create({ data: { name, email } });
        }
    }

    if (actionType === "delete") {
        const id = formData.get("id") as string;
        if (id) {
            await prisma.user.delete({ where: { id: Number(id) } });
        }
    }

    return null;
}

export default function Users() {
    const users = useLoaderData<typeof loader>();

    return (
        <div style={{ padding: "20px" }}>
            <h1>Liste des utilisateurs</h1>
            <ul>
                {users.map((u) => (
                    <li key={u.id} style={{ padding: "8px" }}>
                        {u.name} ({u.email})
                        {" "}
                        <Form method="post" style={{ display: "inline" }}>
                            <input type="hidden" name="id" value={u.id} />
                            <button type="submit" name="_action" value="delete">
                                Supprimer
                            </button>
                        </Form>
                    </li>
                ))}
            </ul>

            <h2>Ajouter un utilisateur</h2>
            <Form method="post">
                <input name="name" placeholder="Nom" required />
                <input name="email" placeholder="Email" required />
                <button type="submit" name="_action" value="add">
                    Ajouter
                </button>
            </Form>
        </div>
    );
}
