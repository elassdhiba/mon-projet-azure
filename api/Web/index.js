const fs = require('fs');
const path = require('path');

// GET /api/web : sert la page HTML
module.exports = async function (context) {
  // Le dossier frontend n'est pas au même niveau en local et sous Docker
  const page = ['../frontend', '../../frontend']
    .map(d => path.join(__dirname, d, 'index.html'))
    .find(p => fs.existsSync(p));

  context.res = page
    ? { headers: { 'Content-Type': 'text/html; charset=utf-8' }, body: fs.readFileSync(page, 'utf8') }
    : { status: 404, body: 'Page introuvable' };
};
