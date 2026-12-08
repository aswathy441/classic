export async function getGoogleReviews() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "reviews",
      },
      next: { revalidate: 86400 }, // refreshes once a day
    });
    if (!res.ok) return null;
    const data = await res.json();

    const reviews = (data.reviews || [])
      .map((r) => ({
        quote: r.text?.text || r.originalText?.text || "",
        name: r.authorAttribution?.displayName || "Google user",
        role: r.relativePublishTimeDescription || "Google review",
        avatar: r.authorAttribution?.photoUri || "/images/avatar-1.jpg",
        rating: r.rating || 5,
      }))
      .filter((r) => r.quote.trim().length > 20 && r.rating >= 4)
      .slice(0, 2);

    return reviews.length ? reviews : null;
  } catch {
    return null;
  }
}