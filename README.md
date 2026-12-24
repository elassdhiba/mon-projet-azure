# Mini-plateforme de stockage cloud locale

Azurite + Azure Functions (Node.js, modèle V3) + Docker. Aucun compte Azure requis.

## Lancement avec Docker Compose
    docker compose up --build
Interface : http://localhost:7071/api/web

## Lancement sans Docker
Prérequis : Node.js 22, Azure Functions Core Tools v4, Azurite.

Terminal 1 :

    azurite --location ~/.azurite --skipApiVersionCheck

Terminal 2 :

    cd api
    npm install
    func start

Le fichier `api/local.settings.json` n'est pas versionné. Il doit définir
`AzureWebJobsStorage`, `FUNCTIONS_WORKER_RUNTIME`, `STORAGE_CONNECTION_STRING`
et `BLOB_CONTAINER`.

## API
| Méthode | Route | Rôle |
|---|---|---|
| POST | /api/upload?filename= | Envoyer un fichier |
| GET | /api/list | Lister les fichiers |
| GET | /api/download?filename= | Télécharger |
| DELETE | /api/delete?filename= | Supprimer |
| GET | /api/sas?filename= | Lien temporaire (1 h) |
