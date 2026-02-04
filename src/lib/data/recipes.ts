export type Recipe = {
  id: string;
  title: string;
  description: string;
  image: string;
  timeMinutes: number;
  baseServings: number;
  tags: string[];
  ingredients: {
    name: string;
    quantity: number;
    unit: string;
  }[];
  steps: string[];
  nutrition: {
    calories: string;
    protein: string;
    iron: string;
  };
};

export const recipes: Recipe[] = [
  {
    id: 'salmon-bowl',
    title: 'Citrus Salmon Power Bowl',
    description: 'High-protein, omega-3 rich bowl with roasted veggies and quinoa.',
    image:
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80',
    timeMinutes: 25,
    baseServings: 2,
    tags: ['high-protein', 'postpartum', 'gluten-free'],
    ingredients: [
      { name: 'salmon fillet', quantity: 12, unit: 'oz' },
      { name: 'quinoa', quantity: 1, unit: 'cup' },
      { name: 'baby spinach', quantity: 3, unit: 'cups' },
      { name: 'orange', quantity: 1, unit: 'whole' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' }
    ],
    steps: [
      'Cook quinoa according to package directions.',
      'Roast salmon with olive oil, salt, and pepper at 400°F for 12 minutes.',
      'Assemble bowls with spinach, quinoa, salmon, and orange segments.'
    ],
    nutrition: {
      calories: '480 kcal',
      protein: '36g',
      iron: '25% DV'
    }
  },
  {
    id: 'lentil-stew',
    title: 'Cozy Tomato Lentil Stew',
    description: 'One-pot, iron-rich stew for quick nourishment.',
    image:
      'https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&w=1200&q=80',
    timeMinutes: 30,
    baseServings: 4,
    tags: ['one-pot', 'high-iron', 'vegetarian'],
    ingredients: [
      { name: 'lentils', quantity: 1.5, unit: 'cups' },
      { name: 'diced tomatoes', quantity: 28, unit: 'oz' },
      { name: 'yellow onion', quantity: 1, unit: 'whole' },
      { name: 'carrot', quantity: 2, unit: 'whole' },
      { name: 'vegetable broth', quantity: 4, unit: 'cups' }
    ],
    steps: [
      'Sauté onion and carrots until soft.',
      'Add lentils, tomatoes, broth, and simmer for 20 minutes.',
      'Season with cumin, salt, and lemon juice.'
    ],
    nutrition: {
      calories: '360 kcal',
      protein: '20g',
      iron: '30% DV'
    }
  },
  {
    id: 'no-cook-wraps',
    title: 'No-Cook Hummus Veggie Wraps',
    description: 'Fresh, no-cook wraps for busy afternoons.',
    image:
      'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=1200&q=80',
    timeMinutes: 10,
    baseServings: 2,
    tags: ['no-cook', 'kid-friendly', 'vegetarian'],
    ingredients: [
      { name: 'whole wheat tortillas', quantity: 4, unit: 'whole' },
      { name: 'hummus', quantity: 0.5, unit: 'cup' },
      { name: 'cucumber', quantity: 1, unit: 'whole' },
      { name: 'bell pepper', quantity: 1, unit: 'whole' },
      { name: 'feta', quantity: 4, unit: 'oz' }
    ],
    steps: [
      'Spread hummus on tortillas.',
      'Layer sliced veggies and feta.',
      'Roll, slice, and serve.'
    ],
    nutrition: {
      calories: '320 kcal',
      protein: '14g',
      iron: '10% DV'
    }
  }
];
