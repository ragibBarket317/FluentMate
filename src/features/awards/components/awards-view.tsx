import { getMyBadges } from "@/features/awards/queries";
import { BadgeTile } from "./badge-tile";

export async function AwardsView() {
  const badges = await getMyBadges();
  const earnedCount = badges.filter((badge) => badge.earnedAt !== null).length;
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-display text-3xl tracking-wide">Awards</h1>
        <p className="bangla text-muted-foreground">
          {earnedCount === 0
            ? "এখনো একটাও ব্যাজ নেই। প্রথম লেসন পাস করলেই প্রথমটা পাবে 👣"
            : `${earnedCount}টা ব্যাজ জিতেছ! শোকেস ভরাতে থাকো 🏆`}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {badges.map((badge) => (
          <BadgeTile key={badge.id} badge={badge} />
        ))}
      </ul>
    </div>
  );
}
