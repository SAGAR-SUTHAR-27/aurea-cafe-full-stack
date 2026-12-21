const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { auth } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Get all menu items grouped by category
router.get('/', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        menuItems: {
          include: {
            likes: true,
            reviews: { where: { approved: true } }
          }
        }
      },
      orderBy: { sortOrder: 'asc' }
    });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single menu item with reviews
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true,
        likes: true,
        reviews: {
          where: { approved: true },
          include: { user: { select: { id: true, name: true, avatar: true } } },
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!menuItem) return res.status(404).json({ error: 'Menu item not found' });
    res.json(menuItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Toggle Like
router.post('/:id/like', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const menuItemId = parseInt(id);
    const userId = req.user.id;

    const existingLike = await prisma.like.findFirst({
      where: { userId, menuItemId }
    });

    if (existingLike) {
      await prisma.like.delete({ where: { id: existingLike.id } });
      res.json({ liked: false });
    } else {
      await prisma.like.create({
        data: { userId, menuItemId }
      });
      res.json({ liked: true });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit Review
router.post('/:id/review', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const menuItemId = parseInt(id);
    const userId = req.user.id;

    // Optional: check if user already reviewed
    const existingReview = await prisma.review.findFirst({
      where: { userId, menuItemId }
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this item' });
    }

    const review = await prisma.review.create({
      data: {
        userId,
        menuItemId,
        rating,
        comment,
        approved: false // Needs admin approval by default
      }
    });

    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
