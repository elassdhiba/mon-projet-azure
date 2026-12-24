const { BlobServiceClient } = require('@azure/storage-blob');

// GET /api/list : liste les fichiers du conteneur
module.exports = async function (context, req) {
  try {
    const client = BlobServiceClient.fromConnectionString(process.env.STORAGE_CONNECTION_STRING);
    const container = client.getContainerClient(process.env.BLOB_CONTAINER || 'uploads');
    await container.createIfNotExists(); // couvre F1 : créer le conteneur

    const fichiers = [];
    for await (const blob of container.listBlobsFlat()) fichiers.push(blob.name);

    context.res = { status: 200, body: { fichiers, total: fichiers.length } };
  } catch (err) {
    context.res = { status: 500, body: { erreur: err.message } };
  }
};
