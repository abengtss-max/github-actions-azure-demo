const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>GitHub Actions + Azure Demo</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .container {
            text-align: center;
            background: rgba(255,255,255,0.1);
            padding: 50px;
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          }
          h1 { font-size: 3em; margin: 0; }
          p { font-size: 1.2em; }
          .badge { 
            background: #28a745; 
            padding: 10px 20px; 
            border-radius: 5px;
            display: inline-block;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 Deployment Successful!</h1>
          <p>This app was deployed using <strong>GitHub Actions</strong></p>
          <p>Running on <strong>Azure App Service</strong></p>
          <div class="badge">✅ CI/CD Pipeline Active</div>
          <p style="margin-top: 30px; font-size: 0.9em;">
            Deployed at: ${new Date().toLocaleString()}
          </p>
        </div>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});