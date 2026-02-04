import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@parentpalate.com' },
    update: {},
    create: {
      email: 'demo@parentpalate.com',
      household: {
        create: {
          adults: 2,
          kids: 1,
          infants: 0,
          kidWeight: 0.7
        }
      },
      preferences: {
        create: {
          diet: 'omnivore',
          allergies: 'nuts',
          intolerances: 'gluten',
          budget: 'balanced',
          time: '30'
        }
      }
    }
  });

  const recipe = await prisma.recipe.create({
    data: {
      title: 'Demo Power Bowl',
      description: 'Seeded recipe for demo mode.',
      image:
        'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80',
      timeMinutes: 25,
      baseServings: 2,
      tags: 'high-protein,postpartum',
      steps: 'Cook quinoa, roast salmon, assemble bowls.',
      nutrition: 'Calories 480; Protein 36g; Iron 25% DV',
      userCreated: false,
      ingredients: {
        create: [
          { name: 'salmon fillet', quantity: 12, unit: 'oz' },
          { name: 'quinoa', quantity: 1, unit: 'cup' },
          { name: 'baby spinach', quantity: 3, unit: 'cups' }
        ]
      }
    }
  });

  await prisma.cart.upsert({
    where: { id: 'demo-cart' },
    update: {},
    create: {
      id: 'demo-cart',
      fulfillment: 'delivery',
      partner: 'instacart',
      userId: user.id,
      items: {
        create: [
          { name: 'salmon fillet', quantity: 12, unit: 'oz' },
          { name: 'quinoa', quantity: 1, unit: 'cup' }
        ]
      }
    }
  });

  console.log('Seeded demo user and recipe', recipe.id);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
