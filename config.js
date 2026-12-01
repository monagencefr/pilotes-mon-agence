/* Réglages des Pilotes Mon-agence : à compléter lors de la mise en ligne */
window.PILOTES_CONFIG = {
  clientId: "e118dd3a-30d3-4903-938c-089f5a11c41b",            /* ID d'application (client) donné par Microsoft Entra */
  tenantId: "acbb109f-41a5-487d-81b9-4e4100876885",            /* ID de l'annuaire (locataire) Microsoft Entra */
  site: "edelman75.sharepoint.com:/sites/www.mon-agence.fr",  /* site SharePoint de l'agence */
  folder: "Pilotes",       /* dossier des données des pilotes dans Documents */
  director: "paris16d@mon-agence.fr",  /* compte du Président, qui voit tous les pilotes */
  owners: { vente: "paris16c3@mon-agence.fr", location: "paris16c2@mon-agence.fr" }  /* OneDrive des pilotes Vente et Location */
};
