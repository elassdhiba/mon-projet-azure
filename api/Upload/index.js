const { BlobServiceClient } = require('@azure/storage-blob');

// POST /api/upload : enregistre un fichier dans Azurite
module.exports = async function (context, req) {
  try {
    let nom = req.query.filename;
    let data = req.bufferBody;
    let type = req.headers['content-type'];

    // Envoi par formulaire : champ "file"
    if (type && type.startsWith('multipart/form-data')) {
      const champ = req.parseFormBody().get('file');
      nom = nom || (champ && champ.fileName);
      data = champ && champ.value;
      type = champ && champ.contentType;
    }

    if (!nom || !data || !data.length) {
      context.res = { status: 400, body: { erreur: 'Nom ou contenu du fichier manquant' } };
      return;
    }

    const client = BlobServiceClient.fromConnectionString(process.env.STORAGE_CONNECTION_STRING);
    const container = client.getContainerClient(process.env.BLOB_CONTAINER || 'uploads');
    await container.createIfNotExists();
    await container.getBlockBlobClient(nom).uploadData(data, {
      blobHTTPHeaders: { blobContentType: type || 'application/octet-stream' }
    });

    context.res = { status: 201, body: { message: `Fichier ${nom} uploadé avec succès` } };
  } catch (err) {
    context.res = { status: 500, body: { erreur: err.message } };
  }
};
