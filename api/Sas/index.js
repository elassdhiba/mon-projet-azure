const { BlobServiceClient, BlobSASPermissions } = require('@azure/storage-blob');

// GET /api/sas?filename=... : lien de partage en lecture seule (1 heure)
module.exports = async function (context, req) {
  try {
    const nom = req.query.filename;
    if (!nom) {
      context.res = { status: 400, body: { erreur: 'Paramètre filename manquant' } };
      return;
    }
    const client = BlobServiceClient.fromConnectionString(process.env.STORAGE_CONNECTION_STRING);
    const blob = client.getContainerClient(process.env.BLOB_CONTAINER || 'uploads').getBlockBlobClient(nom);
    if (!(await blob.exists())) {
      context.res = { status: 404, body: { erreur: 'Fichier introuvable' } };
      return;
    }
    const expiration = new Date(Date.now() + 60 * 60 * 1000);
    let url = await blob.generateSasUrl({
      permissions: BlobSASPermissions.parse('r'),
      expiresOn: expiration
    });
    // Sous Docker, le navigateur ne connaît pas l'hôte "azurite"
    url = url.replace('//azurite:', '//localhost:');

    context.res = { status: 200, body: { url, expiration } };
  } catch (err) {
    context.res = { status: 500, body: { erreur: err.message } };
  }
};
