import React from "react";
import { RouterProvider, Outlet } from "react-router";

// Ici, le router sera automatiquement injecté via routes.ts
export default function Root() {
    return (
        <html lang="fr">
        <head>
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>Stage Remix</title>
        </head>
        <body>
        <Outlet /> {/* Les routes seront rendues ici */}
        </body>
        </html>
    );
}
