const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create categories
  const breakfast = await prisma.category.upsert({
    where: { name: 'Breakfast' },
    update: {},
    create: {
      name: 'Breakfast',
      description: 'Start your day right',
      sortOrder: 1,
    },
  });

  const lunch = await prisma.category.upsert({
    where: { name: 'Lunch' },
    update: {},
    create: {
      name: 'Lunch',
      description: 'Midday delights',
      sortOrder: 2,
    },
  });

  const dinner = await prisma.category.upsert({
    where: { name: 'Dinner' },
    update: {},
    create: {
      name: 'Dinner',
      description: 'Evening specialties',
      sortOrder: 3,
    },
  });

  const beverages = await prisma.category.upsert({
    where: { name: 'Beverages' },
    update: {},
    create: {
      name: 'Beverages',
      description: 'Refreshing drinks',
      sortOrder: 4,
    },
  });

  const desserts = await prisma.category.upsert({
    where: { name: 'Desserts' },
    update: {},
    create: {
      name: 'Desserts',
      description: 'Sweet treats',
      sortOrder: 5,
    },
  });

  // Create menu items
  const menuItems = [
    // Breakfast
    {
      name: 'Classic Pancakes',
      description: 'Fluffy pancakes served with maple syrup and butter',
      price: 8.99,
      image: '/images/pancakes.jpg',
      categoryId: breakfast.id,
      available: true,
    },
    {
      name: 'Eggs Benedict',
      description: 'Poached eggs on English muffin with hollandaise sauce',
      price: 12.99,
      image: '/images/eggs-benedict.jpg',
      categoryId: breakfast.id,
      available: true,
    },
    {
      name: 'Avocado Toast',
      description: 'Smashed avocado on sourdough with poached egg',
      price: 10.99,
      image: '/images/avocado-toast.jpg',
      categoryId: breakfast.id,
      available: true,
    },
    // Lunch
    {
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce with parmesan and croutons',
      price: 11.99,
      image: '/images/caesar-salad.jpg',
      categoryId: lunch.id,
      available: true,
    },
    {
      name: 'Club Sandwich',
      description: 'Triple-decker with turkey, bacon, lettuce, and tomato',
      price: 13.99,
      image: '/images/club-sandwich.jpg',
      categoryId: lunch.id,
      available: true,
    },
    {
      name: 'Margherita Pizza',
      description: 'Fresh mozzarella, tomato sauce, and basil',
      price: 14.99,
      image: '/images/margherita-pizza.jpg',
      categoryId: lunch.id,
      available: true,
    },
    // Dinner
    {
      name: 'Grilled Salmon',
      description: 'Atlantic salmon with seasonal vegetables',
      price: 22.99,
      image: '/images/grilled-salmon.jpg',
      categoryId: dinner.id,
      available: true,
    },
    {
      name: 'Ribeye Steak',
      description: '12oz ribeye with mashed potatoes and asparagus',
      price: 28.99,
      image: '/images/ribeye-steak.jpg',
      categoryId: dinner.id,
      available: true,
    },
    {
      name: 'Mushroom Risotto',
      description: 'Creamy Arborio rice with wild mushrooms',
      price: 18.99,
      image: '/images/mushroom-risotto.jpg',
      categoryId: dinner.id,
      available: true,
    },
    // Beverages
    {
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam',
      price: 4.99,
      image: '/images/cappuccino.jpg',
      categoryId: beverages.id,
      available: true,
    },
    {
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 5.99,
      image: '/images/orange-juice.jpg',
      categoryId: beverages.id,
      available: true,
    },
    {
      name: 'Iced Latte',
      description: 'Espresso with cold milk over ice',
      price: 5.49,
      image: '/images/iced-latte.jpg',
      categoryId: beverages.id,
      available: true,
    },
    // Desserts
    {
      name: 'Chocolate Cake',
      description: 'Rich chocolate layer cake with ganache',
      price: 7.99,
      image: '/images/chocolate-cake.jpg',
      categoryId: desserts.id,
      available: true,
    },
    {
      name: 'Tiramisu',
      description: 'Italian coffee-flavored dessert',
      price: 8.99,
      image: '/images/tiramisu.jpg',
      categoryId: desserts.id,
      available: true,
    },
    {
      name: 'Crème Brûlée',
      description: 'Classic French custard with caramelized sugar',
      price: 7.49,
      image: '/images/creme-brulee.jpg',
      categoryId: desserts.id,
      available: true,
    },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { name: item.name },
      update: {},
      create: item,
    });
  }

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
