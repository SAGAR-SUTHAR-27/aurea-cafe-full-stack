const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Apply admin auth to all routes in this file
router.use(adminAuth);

// Get dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const usersCount = await prisma.user.count();
    const reviewsCount = await prisma.review.count();
    const itemsCount = await prisma.menuItem.count();
    const contactsCount = await prisma.contactMessage.count();
    
    res.json({ usersCount, reviewsCount, itemsCount, contactsCount });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Menu Management
router.post('/menu', async (req, res) => {
  try {
    const { name, description, price, image, categoryId, featured } = req.body;
    const menuItem = await prisma.menuItem.create({
      data: { name, description, price: parseFloat(price), image, categoryId: parseInt(categoryId), featured }
    });
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/menu/:id', async (req, res) => {
  try {
    const { name, description, price, image, categoryId, featured } = req.body;
    const menuItem = await prisma.menuItem.update({
      where: { id: parseInt(req.params.id) },
      data: { name, description, price: parseFloat(price), image, categoryId: parseInt(categoryId), featured }
    });
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/menu/:id', async (req, res) => {
  try {
    await prisma.menuItem.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Review Moderation
router.get('/reviews', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      include: {
        user: { select: { name: true, email: true } },
        menuItem: { select: { name: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/reviews/:id', async (req, res) => {
  try {
    const { approved } = req.body;
    const review = await prisma.review.update({
      where: { id: parseInt(req.params.id) },
      data: { approved }
    });
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get contacts
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get users
router.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
