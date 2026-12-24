const { BlobServiceClient } = require('@azure/storage-blob');

// DELETE /api/delete?filename=... : supprime un fichier
module.exports = async function (context, req) {
  try {
    const nom = req.query.filename;
    if (!nom) {
      context.res = { status: 400, body: { erreur: 'Paramètre filename manquant' } };
      return;
    }
    const client = BlobServiceClient.fromConnectionString(process.env.STORAGE_CONNECTION_STRING);
    const blob = client.getContainerClient(process.env.BLOB_CONTAINER || 'uploads').getBlockBlobClient(nom);
    const resultat = await blob.deleteIfExists();
    context.res = resultat.succeeded
      ? { status: 200, body: { message: `Fichier ${nom} supprimé` } }
      : { status: 404, body: { erreur: 'Fichier introuvable' } };
  } catch (err) {
    context.res = { status: 500, body: { erreur: err.message } };
  }
};
