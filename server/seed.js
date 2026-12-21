const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aurea.cafe' },
    update: {},
    create: {
      email: 'admin@aurea.cafe',
      name: 'Aurea Admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create Categories
  const categories = [
    { name: 'Signature Coffee', slug: 'signature-coffee', sortOrder: 1 },
    { name: 'Classic Beverages', slug: 'classic-beverages', sortOrder: 2 },
    { name: 'Breakfast', slug: 'breakfast', sortOrder: 3 },
    { name: 'Lunch', slug: 'lunch', sortOrder: 4 },
    { name: 'Desserts', slug: 'desserts', sortOrder: 5 },
    { name: 'Pastries', slug: 'pastries', sortOrder: 6 },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const allCats = await prisma.category.findMany();
  const getCatId = (slug) => allCats.find((c) => c.slug === slug).id;

  // Menu Items - matching home page images exactly
  const menuItems = [
    // Signature Coffee
    {
      name: 'Aurea Reserve Espresso',
      description: 'Our signature blend, rich and full-bodied.',
      price: 4.50,
      image: '/images/element-447251416-1789746785994.jpg.jpeg',
      categoryId: getCatId('signature-coffee'),
      featured: true
    },
    {
      name: 'Vanilla Bean Latte',
      description: 'Espresso with steamed milk and real vanilla bean syrup.',
      price: 5.50,
      image: '/images/element-843209332-1789746801221.jpg.jpeg',
      categoryId: getCatId('signature-coffee'),
      featured: true
    },
    
    // Classic Beverages - using the same images from home page assets
    {
      name: 'Iced Caramel Macchiato',
      description: 'Chilled espresso over milk and ice, topped with a caramel drizzle.',
      price: 5.00,
      image: '/images/01a0de41-9346-7afb-9a47-ace204c92a96.webp',
      categoryId: getCatId('classic-beverages'),
      featured: true
    },
    {
      name: 'Hot Chocolate',
      description: 'Rich, creamy cocoa made with steamed milk and topped with marshmallows.',
      price: 4.25,
      image: '/images/a3f62d0b-a0b3-44a9-8281-5ed66131e0a5.webp',
      categoryId: getCatId('classic-beverages'),
      featured: true
    },
   
    
    // Breakfast
    {
      name: 'Avocado Toast',
      description: 'Smashed avocado, poached egg, cherry tomatoes, and microgreens on artisan sourdough.',
      price: 12.00,
      image: '/images/01a0ecbb-6761-7d5c-852e-518cfc8726f6.webp',
      categoryId: getCatId('breakfast'),
      featured: true
    },
    {
      name: 'Artisan Breakfast Platter',
      description: 'Folded herb omelette, sliced avocado, seasonal greens, and toasted sourdough.',
      price: 14.50,
      image: '/images/19d9a834-d18c-464c-bb5e-4fbd8a58fc45.webp',
      categoryId: getCatId('breakfast'),
      featured: true
    },
    
    // Lunch
    {
      name: 'Truffle Mushroom Risotto',
      description: 'Creamy Arborio rice with wild mushrooms, parmesan, and a hint of truffle oil.',
      price: 18.50,
      image: '/images/779c6cd2-6808-4ce9-b86d-b91f402b5ccf.webp',
      categoryId: getCatId('lunch'),
      featured: true
    },
    {
      name: 'Grilled Salmon Bowl',
      description: 'Fresh grilled salmon over quinoa with roasted vegetables and lemon tahini dressing.',
      price: 22.00,
      image: '/images/element-465769061-1789747292901.jpg.jpeg',
      categoryId: getCatId('lunch'),
      featured: true
    },
    
    // Desserts
    {
      name: 'Classic Tiramisu',
      description: 'Layers of coffee-soaked ladyfingers and mascarpone cream.',
      price: 8.50,
      image: '/images/50e0b1b6-f778-4062-8210-8428eab4465f.webp',
      categoryId: getCatId('desserts'),
      featured: true
    },
    {
      name: 'New York Cheesecake',
      description: 'Rich and creamy cheesecake with a graham cracker crust and berry compote.',
      price: 9.00,
      image: '/images/88bce957-abfa-488f-ad8d-b4663bb2e023.webp',
      categoryId: getCatId('desserts'),
      featured: true
    },
    
    // Pastries
    {
      name: 'Croissant',
      description: 'Buttery, flaky, freshly baked daily.',
      price: 4.00,
      image: '/images/acc72074-f795-447b-b3b4-9527ecbcadc7.webp',
      categoryId: getCatId('pastries'),
      featured: true
    },
    {
      name: 'Pain au Chocolat',
      description: 'Classic French pastry with a rich dark chocolate center.',
      price: 4.50,
      image: '/images/1b4502e6-8857-4599-b747-10697f434f60.webp',
      categoryId: getCatId('pastries'),
      featured: true
    }
  ];

  await prisma.menuItem.deleteMany({}); // Clear existing items to prevent duplicates
  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: item
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
