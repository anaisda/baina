const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const db = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Admin user
  const email = process.env.ADMIN_EMAIL ?? 'admin@baina.dz'
  const password = process.env.ADMIN_PASSWORD ?? 'BainaAdmin2025!'
  const hash = await bcrypt.hash(password, 12)

  await db.adminUser.upsert({
    where: { email },
    update: { password: hash },
    create: { email, password: hash, name: 'Anais Daoud' },
  })
  console.log(`✓ Admin user: ${email}`)

  // Stats
  await db.stat.deleteMany()
  await db.stat.createMany({
    data: [
      { value: '20+', labelEn: 'Companies worldwide', labelFr: 'Entreprises dans le monde', labelAr: 'شركة حول العالم', order: 0 },
      { value: '50+', labelEn: 'Projects delivered', labelFr: 'Projets livrés', labelAr: 'مشروع منجز', order: 1 },
      { value: 'PhD', labelEn: 'Research-led team', labelFr: 'Équipe pilotée par la recherche', labelAr: 'فريق بقيادة بحثية', order: 2 },
      { value: '98%', labelEn: 'Client satisfaction', labelFr: 'Satisfaction client', labelAr: 'رضا العملاء', order: 3 },
    ],
  })
  console.log('✓ Stats')

  // Testimonials
  await db.testimonial.deleteMany()
  await db.testimonial.createMany({
    data: [
      {
        authorName: 'Dr. Karim Benali',
        authorTitle: 'Director',
        authorCompany: 'Private Healthcare Group',
        contentEn: 'Baina built our hospital management system in record time. The team understood both the clinical and the administrative requirements — something rare in software vendors.',
        contentFr: "Baina a construit notre système de gestion hospitalière en un temps record. L'équipe a compris à la fois les exigences cliniques et administratives — une chose rare.",
        contentAr: 'بنت بيّنة نظام إدارة مستشفانا في وقت قياسي. أدرك الفريق كلاً من المتطلبات السريرية والإدارية.',
        order: 0,
      },
      {
        authorName: 'Nadia Hamdi',
        authorTitle: 'Lab Manager',
        authorCompany: 'Pharmaceutical Laboratory',
        contentEn: 'The LIMS implementation was smooth and professional. Our audit trails are now automatic and our reports take minutes, not hours.',
        contentFr: 'La mise en place du LIMS était fluide et professionnelle. Nos rapports prennent maintenant des minutes, pas des heures.',
        contentAr: 'كان تطبيق نظام LIMS سلساً ومهنياً. أصبحت تقاريرنا تستغرق دقائق بدلاً من ساعات.',
        order: 1,
      },
    ],
  })
  console.log('✓ Testimonials')

  // Map pins
  await db.mapPin.deleteMany()
  await db.mapPin.createMany({
    data: [
      { country: 'Algeria', city: 'Algiers', lat: 36.7538, lng: 3.0588 },
      { country: 'France', lat: 46.2276, lng: 2.2137 },
      { country: 'UAE', lat: 23.4241, lng: 53.8478 },
      { country: 'Morocco', lat: 31.7917, lng: -7.0926 },
      { country: 'Tunisia', lat: 33.8869, lng: 9.5375 },
      { country: 'Saudi Arabia', lat: 23.8859, lng: 45.0792 },
    ],
  })
  console.log('✓ Map pins')

  console.log('\n✅ Seed complete!')
  console.log(`\n Admin: ${email}`)
  console.log(` Password: ${password}`)
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => db.$disconnect())
