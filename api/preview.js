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

    <!-- Lebih cepat -->
    <meta http-equiv="refresh" content="1; url=https://nd-invitation.rf.gd/undangan/${kode}">

    <style>
      body {
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #fdf6ec; /* cream */
        color: #5c4b3b;
        font-family: 'Segoe UI', sans-serif;
        flex-direction: column;
      }

      .spinner {
        width: 45px;
        height: 45px;
        border: 4px solid rgba(92,75,59,0.2);
        border-top: 4px solid #c8a97e; /* gold cream */
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
        margin-bottom: 15px;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .text {
        font-size: 14px;
        opacity: 0.7;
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