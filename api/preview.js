export default function handler(req, res) {
  const kode = req.url.split('/').pop();

  res.setHeader("Content-Type", "text/html");

  res.end(`
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">

    <meta property="og:title" content="The Wedding of Aldo & Ayu">
    <meta property="og:description" content="Kami mengundang Anda">
    <meta property="og:image" content="https://nd-invitation.rf.gd/images/1.jpg">
    <meta property="og:type" content="website">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="https://nd-invitation.rf.gd/images/1.jpg">

    <meta http-equiv="refresh" content="1; url=https://nd-invitation.rf.gd/undangan/${kode}">
  </head>
  <body>Loading...</body>
  </html>
  `);
}