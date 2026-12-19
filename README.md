# staldtjek
A full-stack application that is used by farms to keep track of their areas with animals

## Appwrite schema

The database schema (TablesDB databases, tables, columns and permissions) is defined in `appwrite.config.json`. Deploy it to your Appwrite instance with:

```sh
pnpm appwrite login --endpoint http://localhost:1234/v1
pnpm appwrite push tables
```

## Admin users

Only admins can create, edit and delete areas. Every signed-in user can see them. To make a user an admin, open the Appwrite Console → **Auth** → select the user → **Labels** and add the label `admin`. The `areas` table grants write access to `label:admin`, so Appwrite enforces this server-side.
