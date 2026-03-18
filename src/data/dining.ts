export type KitchenAlertSeverity = "high" | "medium"

export interface DietaryProfile {
  resident: string
  unit: string
  careLevel: "IL" | "AL" | "MC"
  restrictions: string[]
  isLOA?: boolean
}

export interface KitchenAlert {
  id: string
  severity: KitchenAlertSeverity
  text: string
  category: string
}

export interface MealPlan {
  breakfast: string
  lunch: string
  dinner: string
}

export interface DiningData {
  summary: {
    mealsToday: number
    dietaryAccommodations: number
    textureModified: number
    satisfaction: number
  }
  aiSignals: string[]
  alerts: KitchenAlert[]
  dietaryProfiles: DietaryProfile[]
  todayMenu: MealPlan
  weekMenu: { day: string; meals: MealPlan }[]
}

// ---------------------------------------------------------------------------
// Oxnard Vista — story-consistent dining data
// ---------------------------------------------------------------------------
const oxnardVistaDiningData: DiningData = {
  summary: {
    mealsToday: 51,
    dietaryAccommodations: 12,
    textureModified: 3,
    satisfaction: 4.2,
  },

  aiSignals: [
    "Walk-in refrigerator temp at 42°F — monitor, vendor if not stable by Mar 18",
    "Dietary sanitation audit 3 days overdue — coordinate with dietary director",
    "Anderson LOA return Mar 20 — reactivate vegetarian meal prep",
  ],

  alerts: [
    {
      id: "da-001",
      severity: "high",
      text: "Walk-in refrigerator temp fluctuation — monitoring, vendor scheduled if not stable by Mar 18",
      category: "Equipment",
    },
    {
      id: "da-002",
      severity: "high",
      text: "Dietary sanitation audit 3 days overdue — coordinate with dietary director before April survey",
      category: "Compliance",
    },
    {
      id: "da-003",
      severity: "medium",
      text: "Anderson returning from LOA Mar 20 — reactivate vegetarian meal service for 208-A",
      category: "Service",
    },
  ],

  dietaryProfiles: [
    { resident: "Eleanor Vance", unit: "204-A", careLevel: "AL", restrictions: ["Low Sodium", "Diabetic Diet"] },
    { resident: "Harold Mitchell", unit: "MC-12", careLevel: "MC", restrictions: ["Mechanical Soft"] },
    { resident: "Patricia Wong", unit: "110-B", careLevel: "IL", restrictions: ["Vegetarian"] },
    { resident: "Robert Garcia", unit: "305-A", careLevel: "AL", restrictions: ["Low Sodium", "Fluid Restriction"] },
    { resident: "Margaret Thompson", unit: "214-B", careLevel: "AL", restrictions: ["Diabetic"] },
    { resident: "Dorothy Campbell", unit: "MC-08", careLevel: "MC", restrictions: ["Thickened Liquids"] },
    { resident: "Betty Anderson", unit: "208-A", careLevel: "AL", restrictions: ["Vegetarian"], isLOA: true },
    { resident: "Helen Okafor", unit: "108-A", careLevel: "IL", restrictions: ["Low Cholesterol"] },
    { resident: "Frances Kowalski", unit: "MC-15", careLevel: "MC", restrictions: ["Minced"] },
    { resident: "George Yamamoto", unit: "302-B", careLevel: "AL", restrictions: ["Diabetic"] },
    { resident: "Charles Rivera", unit: "106-A", careLevel: "IL", restrictions: ["Iron-Rich"] },
    { resident: "Donald Washington", unit: "306-A", careLevel: "AL", restrictions: ["Renal Diet", "Low Sodium"] },
  ],

  todayMenu: {
    breakfast: "Scrambled eggs, whole wheat toast, seasonal fruit",
    lunch: "Chicken noodle soup, garden salad, dinner roll",
    dinner: "Herb-roasted chicken, mashed potatoes, steamed broccoli, apple cobbler",
  },

  weekMenu: [
    {
      day: "Monday",
      meals: {
        breakfast: "Scrambled eggs, whole wheat toast, seasonal fruit",
        lunch: "Chicken noodle soup, garden salad, dinner roll",
        dinner: "Herb-roasted chicken, mashed potatoes, steamed broccoli, apple cobbler",
      },
    },
    {
      day: "Tuesday",
      meals: {
        breakfast: "Oatmeal with berries, turkey sausage, orange juice",
        lunch: "Turkey club sandwich, tomato bisque, coleslaw",
        dinner: "Baked salmon, rice pilaf, green beans, lemon cake",
      },
    },
    {
      day: "Wednesday",
      meals: {
        breakfast: "Pancakes, scrambled eggs, fresh fruit cup",
        lunch: "Beef vegetable stew, cornbread, mixed greens",
        dinner: "Chicken parmesan, spaghetti, Caesar salad, tiramisu",
      },
    },
    {
      day: "Thursday",
      meals: {
        breakfast: "French toast, bacon, yogurt parfait",
        lunch: "Grilled cheese, minestrone soup, fruit salad",
        dinner: "Pot roast, roasted carrots, mashed potatoes, cherry pie",
      },
    },
    {
      day: "Friday",
      meals: {
        breakfast: "Veggie omelet, whole wheat toast, melon slices",
        lunch: "Fish tacos, black bean salad, chips and salsa",
        dinner: "Shrimp scampi, linguine, garlic bread, key lime pie",
      },
    },
    {
      day: "Saturday",
      meals: {
        breakfast: "Eggs Benedict, hash browns, fresh berries",
        lunch: "BBQ pulled pork sandwich, potato salad, baked beans",
        dinner: "Grilled steak, baked potato, asparagus, chocolate mousse",
      },
    },
    {
      day: "Sunday",
      meals: {
        breakfast: "Waffles, sausage links, fresh-squeezed juice",
        lunch: "Roast turkey, stuffing, cranberry sauce, dinner roll",
        dinner: "Meatloaf, macaroni and cheese, roasted vegetables, apple crumble",
      },
    },
  ],
}

// ---------------------------------------------------------------------------
// Fallback dining data for non-Oxnard communities
// ---------------------------------------------------------------------------
function createFallbackDiningData(): DiningData {
  return {
    summary: {
      mealsToday: 18,
      dietaryAccommodations: 3,
      textureModified: 1,
      satisfaction: 4.0,
    },
    aiSignals: [],
    alerts: [],
    dietaryProfiles: [
      { resident: "Sample Resident A", unit: "101-A", careLevel: "AL", restrictions: ["Low Sodium"] },
      { resident: "Sample Resident B", unit: "105-B", careLevel: "AL", restrictions: ["Diabetic"] },
      { resident: "Sample Resident C", unit: "MC-01", careLevel: "MC", restrictions: ["Mechanical Soft"] },
    ],
    todayMenu: {
      breakfast: "Scrambled eggs, toast, fruit",
      lunch: "Soup and sandwich, side salad",
      dinner: "Grilled chicken, vegetables, dessert",
    },
    weekMenu: [],
  }
}

// ---------------------------------------------------------------------------
// Public getter
// ---------------------------------------------------------------------------
export function getDiningData(communityId: string): DiningData {
  if (communityId === "oxnard-vista") {
    return oxnardVistaDiningData
  }
  return createFallbackDiningData()
}
