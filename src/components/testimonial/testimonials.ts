import type { Testimony } from "@/utils/PropTypes";
import googlePlace from "./reviews.json";
import clientNotes from "./testimony.json";

/** "Stella Bosire, Former CEO, Kenya Medical Association" -> name + role. */
function splitAuthor(author: string): { name: string; role?: string } {
  const [name, ...role] = author.split(",").map((part) => part.trim());
  return { name, role: role.length ? role.join(", ") : undefined };
}

const google: Testimony[] = googlePlace.result.reviews.map((review) => ({
  author_name: review.author_name,
  text: review.text.trim(),
  rating: review.rating,
  source: "Google review",
}));

const direct: Testimony[] = clientNotes
  .map((note) => {
    const { name, role } = splitAuthor(note.author);
    return { author_name: name, text: note.content.trim(), source: role ?? "Client" };
  });

/** Every testimonial shown on the home page, Google reviews first. */
export const testimonials: Testimony[] = [...google, ...direct];

/** Overall Google rating of the showroom. */
export const googleRating: number = googlePlace.result.rating;
