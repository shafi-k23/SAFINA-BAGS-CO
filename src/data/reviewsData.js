export const initialReviews = [
  { id: 1, name: "Shafiulla", rating: 5, comment: "Exceptional quality backpacks. We ordered 500 for our corporate event and they arrived ahead of schedule. The stitching is top-notch.", date: "2026-04-15" },
  { id: 2, name: "Priya S.", rating: 5, comment: "Safina Bags exceeded our expectations. The custom logo embroidery was perfect.", date: "2026-03-22" },
  { id: 3, name: "Vikram K.", rating: 4, comment: "Great bags, very durable materials. Communication with the team was very smooth via WhatsApp.", date: "2026-02-10" },
  { id: 4, name: "Anjali M.", rating: 5, comment: "I've been sourcing from them for a year now. Always consistent quality. Highly recommended for B2B wholesale.", date: "2026-01-05" }
];

export const getReviews = () => {
  const saved = localStorage.getItem('safina-reviews-v2');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('safina-reviews-v2', JSON.stringify(initialReviews));
  return initialReviews;
};

export const saveReview = (review) => {
  const currentReviews = getReviews();
  const newReviews = [review, ...currentReviews];
  localStorage.setItem('safina-reviews-v2', JSON.stringify(newReviews));
  return newReviews;
};
