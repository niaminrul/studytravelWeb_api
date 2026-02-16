import express, { Request, Response } from 'express';
import { v2 as cloudinary } from 'cloudinary';

const { CLOUDINARY_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

if (!CLOUDINARY_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  throw new Error('Cloudinary environment variables are not set');
}

cloudinary.config({
  cloud_name: CLOUDINARY_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET
});

export const createImage = async (req: Request, res: Response) => {
  try {
    const { image } = req.body;
    
    // ตรวจสอบว่ามี image หรือไม่
    if (!image) {
      return res.status(400).json({ message: 'No image provided' });
    }

    const result = await cloudinary.uploader.upload(image, {
      public_id: `${Date.now()}`,
      resource_type: "auto", // ✅ แก้จาก "resoure_type"
      folder: "landmark"
    });
    
    console.log('Upload result:', result);
    
    // ส่งข้อมูลที่เป็นประโยชน์กลับไป
    res.status(200).json({
      message: 'Upload image success',
      url: result.secure_url,
      public_id: result.public_id,
      secure_url: result.secure_url
    });

  } catch (error: any) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      message: 'Server Error',
      error: error.message 
    });
  }
};