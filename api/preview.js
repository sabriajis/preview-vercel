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

    <meta http-equiv="refresh" content="2; url=https://nd-invitation.rf.gd/undangan/${kode}">

    <style>
      body {
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #0f172a;
        color: white;
        font-family: sans-serif;
        flex-direction: column;
      }

      .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid rgba(255,255,255,0.2);
        border-top: 5px solid #22c55e;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-bottom: 15px;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .text {
        opacity: 0.8;
        font-size: 14px;
      }
    </style>
  </head>

  <body>
    <div class="spinner"></div>
    <div class="text">Membuka undangan...</div>
  </body>
  </html>
  `);
}