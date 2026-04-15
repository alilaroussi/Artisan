import { useState } from "react";
import StarRating from "./StarRating";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Review } from "@/data/mockData";

interface ReviewSectionProps {
  reviews: Review[];
}

const ReviewSection = ({ reviews: initialReviews }: ReviewSectionProps) => {
  const [reviews, setReviews] = useState(initialReviews);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = () => {
    if (newRating === 0 || !newComment.trim()) return;
    const review: Review = {
      id: `new-${Date.now()}`,
      author: "Vous",
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split("T")[0],
      artisanId: "",
    };
    setReviews([review, ...reviews]);
    setNewRating(0);
    setNewComment("");
  };

  return (
    <div>
      <h3 className="font-display text-xl font-bold text-foreground mb-6">
        Avis ({reviews.length})
      </h3>

      {/* Add review form */}
      <div className="bg-secondary/50 rounded-lg p-5 mb-6">
        <p className="font-medium text-foreground mb-2">Laisser un avis</p>
        <div className="mb-3">
          <StarRating rating={newRating} interactive onRate={setNewRating} size={24} />
        </div>
        <Textarea
          placeholder="Partagez votre expérience..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="mb-3"
        />
        <Button onClick={handleSubmit} disabled={newRating === 0 || !newComment.trim()}>
          Publier
        </Button>
      </div>

      {/* Review list */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-card-foreground">{review.author}</span>
              <span className="text-xs text-muted-foreground">{review.date}</span>
            </div>
            <StarRating rating={review.rating} size={14} />
            <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
