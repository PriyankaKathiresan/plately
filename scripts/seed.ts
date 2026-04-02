/**
 * Seed script — populates the database with Indian recipes.
 * Run with:  npx tsx scripts/seed.ts
 */

import "dotenv/config";
import mongoose from "mongoose";
import Recipe from "../src/models/Recipe";
import { recipeSeeds } from "../src/lib/recipeData";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI is not set. Add it to .env.local");
  process.exit(1);
}

async function main() {
  console.log("🔌  Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI!);
  console.log("✅  Connected");

  const existing = await Recipe.countDocuments();
  if (existing > 0) {
    console.log(`ℹ️   Found ${existing} recipes already. Dropping collection…`);
    await Recipe.deleteMany({});
  }

  console.log(`📦  Inserting ${recipeSeeds.length} recipes…`);
  await Recipe.insertMany(recipeSeeds);

  const total = await Recipe.countDocuments();
  console.log(`✅  Seeded ${total} recipes successfully!`);

  // Print distribution
  const breakdown = await Recipe.aggregate([
    { $group: { _id: "$mealType", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  console.log("\n📊  Distribution by meal type:");
  for (const b of breakdown) {
    console.log(`   ${b._id}: ${b.count}`);
  }

  await mongoose.disconnect();
  console.log("\n🎉  Done!");
}

main().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
