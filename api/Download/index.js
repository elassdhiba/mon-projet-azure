const { BlobServiceClient } = require('@azure/storage-blob');

// GET /api/download?filename=... : renvoie un fichier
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
    const props = await blob.getProperties();
    context.res = {
      status: 200,
      isRaw: true,
      headers: {
        'Content-Type': props.contentType,
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(nom)}`
      },
      body: await blob.downloadToBuffer()
    };
  } catch (err) {
    context.res = { status: 500, body: { erreur: err.message } };
  }
};
