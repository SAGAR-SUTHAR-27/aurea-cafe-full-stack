import { useState } from 'react';
import { X, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import '../styles/review-modal.css';

const ReviewModal = ({ menuItem, onClose, onSuccess }) => {
  const { token } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(apiUrl(`/api/reviews/menu/${menuItem.id}`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit review');
      }
      
      onSuccess && onSuccess(data);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-modal-overlay" onClick={onClose}>
      <div className="review-modal" onClick={(e) => e.stopPropagation()}>
        <button className="review-modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="review-modal-header">
          <h2>Write a Review</h2>
          <p>{menuItem.name}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="review-modal-form">
          {error && (
            <div className="review-modal-error">
              {error}
            </div>
          )}
          
          <div className="review-rating-section">
            <label>Your Rating *</label>
            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="review-star-btn"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    size={36}
                    fill={(hoverRating || rating) >= star ? '#c9bba0' : 'transparent'}
                    color="#c9bba0"
                  />
                </button>
              ))}
            </div>
          </div>
          
          <div className="review-comment-section">
            <label>Your Review</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this item..."
              rows={5}
            />
          </div>
          
          <div className="review-modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="review-btn review-btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="review-btn review-btn-primary"
              disabled={loading || rating === 0}
            >
              {loading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
