const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { verifyAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

const uploadToCloudinary = (buffer, folder, resourceType = 'image', originalname = 'file') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
        use_filename: true,
        unique_filename: true,
        filename_override: originalname,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
};

const uploadFields = (req, res, next) => {
  const handler = upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'certificate', maxCount: 1 },
  ]);

  handler(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'File upload failed' });
    }
    next();
  });
};

router.get('/users', verifyAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/users', verifyAdmin, uploadFields, async (req, res) => {
  try {
    const fullName = (req.body.fullName || '').trim();
    const email = (req.body.email || '').toLowerCase().trim();
    const password = req.body.password || '';
    const certificateNo = (req.body.certificateNo || '').trim();

    if (!fullName || !email || !password || !certificateNo) {
      return res.status(400).json({
        message: 'fullName, email, password, and certificateNo are required',
      });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const existingCert = await User.findOne({ certificateNo });
    if (existingCert) {
      return res.status(400).json({ message: 'Certificate number already exists' });
    }

    let photoUrl = '';
    let certificateUrl = '';

    const photoFile = req.files?.photo?.[0];
    if (photoFile) {
      if (!photoFile.buffer) {
        return res.status(500).json({ message: 'Upload middleware must use memoryStorage' });
      }
      photoUrl = await uploadToCloudinary(
        photoFile.buffer,
        'ipaf_users',
        'image',
        photoFile.originalname
      );
    }

    const certFile = req.files?.certificate?.[0];
    if (certFile) {
      if (!certFile.buffer) {
        return res.status(500).json({ message: 'Upload middleware must use memoryStorage' });
      }
      const isPdf =
        certFile.mimetype === 'application/pdf' ||
        certFile.originalname?.toLowerCase().endsWith('.pdf');
      certificateUrl = await uploadToCloudinary(
        certFile.buffer,
        'ipaf_certificates',
        isPdf ? 'raw' : 'image',
        certFile.originalname
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      ipafId: (req.body.ipafId || '').trim() || '1011 0265 7126 126',
      certificateNo,
      categoriesText:
        (req.body.categoriesText || '').trim() || 'Mobile Vertical (3a), Mobile Boom (3b)',
      typesShort: (req.body.typesShort || '').trim() || '3a, 3b',
      dateAssessed: (req.body.dateAssessed || '').trim(),
      expiryDate: (req.body.expiryDate || '').trim(),
      trainingCentre:
        (req.body.trainingCentre || '').trim() || 'LiftWise Training Establishment',
      photoUrl,
      certificateUrl,
      isActive: true,
    });

    const result = newUser.toObject();
    delete result.password;
    res.status(201).json(result);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate email or certificate number' });
    }
    res.status(500).json({ message: err.message });
  }
});

router.put('/users/:id', verifyAdmin, uploadFields, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const fields = [
      'fullName',
      'email',
      'ipafId',
      'certificateNo',
      'categoriesText',
      'typesShort',
      'dateAssessed',
      'expiryDate',
      'trainingCentre',
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        user[f] = f === 'email' ? String(req.body[f]).toLowerCase().trim() : String(req.body[f]).trim();
      }
    });

    if (req.body.password && req.body.password.trim() !== '') {
      user.password = await bcrypt.hash(req.body.password, 10);
    }

    const photoFile = req.files?.photo?.[0];
    if (photoFile) {
      if (!photoFile.buffer) {
        return res.status(500).json({ message: 'Upload middleware must use memoryStorage' });
      }
      user.photoUrl = await uploadToCloudinary(
        photoFile.buffer,
        'ipaf_users',
        'image',
        photoFile.originalname
      );
    }

    const certFile = req.files?.certificate?.[0];
    if (certFile) {
      if (!certFile.buffer) {
        return res.status(500).json({ message: 'Upload middleware must use memoryStorage' });
      }
      const isPdf =
        certFile.mimetype === 'application/pdf' ||
        certFile.originalname?.toLowerCase().endsWith('.pdf');
      user.certificateUrl = await uploadToCloudinary(
        certFile.buffer,
        'ipaf_certificates',
        isPdf ? 'raw' : 'image',
        certFile.originalname
      );
    }

    await user.save();
    const result = user.toObject();
    delete result.password;
    res.json(result);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate email or certificate number' });
    }
    res.status(500).json({ message: err.message });
  }
});

router.patch('/users/:id/toggle', verifyAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isActive = !user.isActive;
    await user.save();
    const result = user.toObject();
    delete result.password;
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/users/:id', verifyAdmin, async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
