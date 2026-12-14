import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";

export interface UserBadgeFields {
  userId: Types.ObjectId;
  badgeId: string;
  earnedAt: Date;
}

export type UserBadgeDocument = HydratedDocument<UserBadgeFields>;

const userBadgeSchema = new Schema<UserBadgeFields>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  badgeId: { type: String, required: true },
  earnedAt: { type: Date, default: () => new Date() },
});

userBadgeSchema.index({ userId: 1, badgeId: 1 }, { unique: true });

export const UserBadge =
  (models.UserBadge as Model<UserBadgeFields>) || model<UserBadgeFields>("UserBadge", userBadgeSchema);
