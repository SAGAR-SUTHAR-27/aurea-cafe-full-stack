const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { auth } = require('../middleware/auth');

const prisma = new PrismaClient();

// Get all reviews for a menu item
router.get('/menu/:menuItemId', async (req, res) => {
  try {
    const { menuItemId } = req.params;
    
    const reviews = await prisma.review.findMany({
      where: { menuItemId: parseInt(menuItemId) },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Get all reviews by a user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const reviews = await prisma.review.findMany({
      where: { userId: parseInt(userId) },
      include: {
        menuItem: {
          select: {
            id: true,
            name: true,
            price: true,
            image: true,
            category: {
              select: {
                name: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({ error: 'Failed to fetch user reviews' });
  }
});

// Create a new review
router.post('/menu/:menuItemId', auth, async (req, res) => {
  try {
    const { menuItemId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.userId;
    
    // Validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    // Check if user already reviewed this item
    const existingReview = await prisma.review.findFirst({
      where: {
        userId: parseInt(userId),
        menuItemId: parseInt(menuItemId)
      }
    });
    
    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this item' });
    }
    
    // Create review
    const review = await prisma.review.create({
      data: {
        rating: parseInt(rating),
        comment: comment || '',
        userId: parseInt(userId),
        menuItemId: parseInt(menuItemId)
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });
    
    res.status(201).json(review);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// Update a review
router.put('/:reviewId', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.userId;
    
    // Check if review exists and belongs to user
    const review = await prisma.review.findUnique({
      where: { id: parseInt(reviewId) }
    });
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    if (review.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Not authorized to update this review' });
    }
    
    // Update review
    const updatedReview = await prisma.review.update({
      where: { id: parseInt(reviewId) },
      data: {
        rating: rating ? parseInt(rating) : review.rating,
        comment: comment !== undefined ? comment : review.comment
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });
    
    res.json(updatedReview);
  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// Delete a review
router.delete('/:reviewId', auth, async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user.userId;
    
    // Check if review exists and belongs to user
    const review = await prisma.review.findUnique({
      where: { id: parseInt(reviewId) }
    });
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    if (review.userId !== parseInt(userId)) {
      return res.status(403).json({ error: 'Not authorized to delete this review' });
    }
    
    // Delete review
    await prisma.review.delete({
      where: { id: parseInt(reviewId) }
    });
    
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

module.exports = router;
