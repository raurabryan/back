import express from 'express';
import cors from 'cors';
import { invoiceData } from './invoiceData.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta para obtener la factura
app.get('/api/invoice', (req, res) => {
  console.log('Petición recibida: Obtener factura');
  res.json(invoiceData);
});

// Ruta para verificar salud del servidor
app.get('/api/health', (req, res) => {
  console.log('Petición recibida: Verificar salud del servidor');
  res.json({
    status: 'OK',
    message: 'Backend funcionando correctamente',
    timestamp: new Date().toISOString(),
    endpoints: [
      '/api/invoice - Obtener datos de factura',
      '/api/health - Verificar estado del servidor'
    ]
  });
});

// Ruta para manejar 404
app.use((req, res) => {
  console.log('Ruta no encontrada:', req.url);
  res.status(404).json({
    message: 'API de Facturación',
    description: 'Backend para servir datos de factura al frontend Angular',
    availableEndpoints: [
      '/api/invoice',
      '/api/health'
    ]
  });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ SERVIDOR BACKEND INICIADO`);
  console.log(`URL local: http://localhost:${PORT}`);
});
