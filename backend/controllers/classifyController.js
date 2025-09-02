import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import { loadImage, createCanvas } from 'canvas';
import path from 'path';
import fs from 'fs';

export const classifyImage = async (req, res) => {
  try {
    if (!req.files || !req.files.image) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imageFile = req.files.image;
    const uploadPath = path.join('uploads', imageFile.name);

    // Guardar la imagen temporalmente
    await imageFile.mv(uploadPath);

    // Cargar imagen usando canvas
    const img = await loadImage(uploadPath);
    const canvas = createCanvas(img.width, img.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, img.width, img.height);

    // Convertir imagen a tensor normalizado (float32 entre 0 y 1)
    const input = tf.browser.fromPixels(canvas).toFloat().div(255);

    // Cargar modelo MobileNet
    const model = await mobilenet.load();

    // Clasificar imagen
    const predictions = await model.classify(input);

    // Borrar imagen temporal
    fs.unlinkSync(uploadPath);

    // Devolver resultados correctamente
    res.json({ predictions });

  } catch (error) {
    console.error('Error en classifyImage:', error);
    res.status(500).json({ error: 'Error classifying image' });
  }
};