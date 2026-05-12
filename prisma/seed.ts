import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import * as bcrypt from 'bcrypt';

console.log('--- SEED STARTING (Rich Content & Institutional Data) ---');

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. SEED ROLES
  const roles = [
    { name: 'User' },
    { name: 'Moderator' },
    { name: 'Admin' },
    { name: 'SuperAdmin' },
  ];

  console.log('Seeding roles...');
  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  const roleList = await prisma.role.findMany();
  const getRoleId = (name: string) => roleList.find(r => r.name === name)?.id || 1;

  // 2. SEED TYPES
  const types = [
    { name: 'Article' },
    { name: 'Vidéo' },
    { name: 'Audio' },
    { name: 'Exercice' },
  ];

  console.log('Seeding resource types...');
  for (const type of types) {
    await prisma.type.upsert({
      where: { id: types.indexOf(type) + 1 },
      update: { name: type.name },
      create: type,
    });
  }
  const typeList = await prisma.type.findMany();

  // 3. SEED CATEGORIES
  const categories = [
    { name: 'Santé Publique' },
    { name: 'Prévention' },
    { name: 'Éthique & Droit' },
    { name: 'Innovation Médicale' },
    { name: 'Bien-être au travail' },
  ];

  console.log('Seeding categories...');
  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: categories.indexOf(category) + 1 },
      update: { name: category.name },
      create: category,
    });
  }
  const catList = await prisma.category.findMany();

  // 4. SEED USERS (10)
  console.log('Seeding users...');
  const hashedPassword = await bcrypt.hash('1234', 10);
  const userData = [
    { name: 'Jean Dupont', mail: 'super@admin.com', role: 'SuperAdmin' },
    { name: 'Marie Curie', mail: 'admin1@sante.gouv.fr', role: 'Admin' },
    { name: 'Louis Pasteur', mail: 'admin2@sante.gouv.fr', role: 'Admin' },
    { name: 'Simone Veil', mail: 'modo1@sante.gouv.fr', role: 'Moderator' },
    { name: 'Robert Koch', mail: 'modo2@sante.gouv.fr', role: 'Moderator' },
    { name: 'Alice Martin', mail: 'user1@mail.com', role: 'User' },
    { name: 'Thomas Bernard', mail: 'user2@mail.com', role: 'User' },
    { name: 'Sophie Petit', mail: 'user3@mail.com', role: 'User' },
    { name: 'Julien Roux', mail: 'user4@mail.com', role: 'User' },
    { name: 'Emma Leroy', mail: 'user5@mail.com', role: 'User' },
  ];

  for (const u of userData) {
    await prisma.user.upsert({
      where: { mail: u.mail },
      update: { roleId: getRoleId(u.role) },
      create: {
        name: u.name,
        mail: u.mail,
        password: hashedPassword,
        roleId: getRoleId(u.role),
      },
    });
  }
  const userList = await prisma.user.findMany();

  // 5. SEED RESOURCES (30)
  console.log('Seeding 30 resources with rich content...');
  const resourceTitles = [
    "Guide des protocoles d'urgence en milieu hospitalier",
    "L'impact de l'IA sur le diagnostic précoce des cancers",
    "Prévention des risques psychosociaux en EHPAD",
    "Éthique médicale et fin de vie : les nouveaux enjeux",
    "Nutrition et santé publique : bilan de la décennie",
    "Campagne de vaccination 2026 : guide pratique",
    "Télémédecine : cadre légal et bonnes pratiques",
    "La gestion du stress pour les soignants en première ligne",
    "Épidémiologie moderne : outils et méthodes d'analyse",
    "Accès aux soins en zone rurale : solutions innovantes",
    "Lutte contre le tabagisme : nouvelles perspectives",
    "Sommeil et santé mentale : l'importance de la routine",
    "Hygiène hospitalière : zéro infection nosocomiale",
    "Le microbiote intestinal : un allié pour votre santé",
    "Dépistage des maladies rares chez le nouveau-né",
    "Activité physique adaptée : ordonnance pour tous",
    "Pollution de l'air et impacts cardio-respiratoires",
    "Sécurité des données de santé : guide de conformité",
    "L'addiction aux écrans chez les jeunes : prévenir et agir",
    "Handicap et inclusion dans le parcours de soin",
    "Le don d'organes : informer et sensibiliser",
    "Antibiorésistance : un défi mondial de santé publique",
    "Gériatrie : accompagner le vieillissement actif",
    "Maternité et bien-être post-partum",
    "Premiers secours : les gestes qui sauvent",
    "Cancérologie : les thérapies ciblées de demain",
    "Santé environnementale : comprendre les perturbateurs",
    "Pharmacovigilance : comment signaler un effet indésirable",
    "Dermatologie : prévention des risques solaires",
    "Odontologie : l'importance de la santé bucco-dentaire"
  ];

  const generateRichContent = (title: string) => `
    <div class="rich-text-body">
      <p class="intro-paragraph">
        Ce document constitue un <strong>référentiel majeur</strong> pour les professionnels de santé et les citoyens souhaitant approfondir leurs connaissances sur cette thématique cruciale du <em>Ministère de la Santé</em>.
      </p>
      
      <div class="section-divider"></div>

      <h2>1. Contexte et Enjeux</h2>
      <p>
        L'importance d'une information vérifiée et sourcée est au cœur de notre démarche ministérielle. Dans les chapitres suivants, nous explorons les différentes dimensions du sujet, allant des fondements théoriques aux applications pratiques sur le terrain.
      </p>
      
      <div class="info-card">
        <h3>Points clés identifiés pour 2026 :</h3>
        <ul>
          <li><strong>Amélioration</strong> de la qualité des soins prodigués aux patients à l'échelle nationale.</li>
          <li><strong>Réduction</strong> significative des délais de prise en charge, particulièrement en zone rurale.</li>
          <li><strong>Optimisation</strong> des ressources hospitalières via le déploiement d'outils numériques innovants.</li>
          <li><strong>Renforcement</strong> des actions de prévention primaire auprès du grand public.</li>
        </ul>
      </div>

      <h2>2. Protocoles et Recommandations</h2>
      <p>
        La mise en œuvre de ces recommandations nécessite une approche collaborative et une vigilance constante de la part de tous les acteurs du système de santé. 
        Il est essentiel de rappeler que les protocoles décrits ici ont été validés par une <strong>commission d'experts indépendants</strong>, garantissant ainsi une neutralité scientifique et éthique totale.
      </p>
      
      <blockquote class="quote-style">
        "La santé est un patrimoine commun que nous devons protéger par la rigueur de nos méthodes et l'excellence de notre service public."
      </blockquote>

      <h2>3. Analyse Statistique et Impact</h2>
      <p>
        Les données statistiques récentes montrent une <strong>corrélation directe</strong> entre l'application rigoureuse de ces méthodes et l'amélioration globale des indicateurs de santé publique. Les graphiques consolidés confirment une baisse de 15% des incidents liés à une mauvaise application des protocoles précédents.
      </p>
      
      <div class="subsection">
        <h3>3.1. Méthodologie d'évaluation</h3>
        <p>
          Notre équipe a suivi un panel de 1 200 établissements sur une période de 18 mois pour s'assurer de la pertinence et de la sécurité des nouvelles directives incluses dans ce dossier spécialisé.
        </p>
      </div>

      <div class="section-divider"></div>

      <h2>Conclusion</h2>
      <p>
        En conclusion, ce dossier vise à fournir les outils nécessaires pour une prise en charge optimale, tout en respectant scrupuleusement les cadres éthiques et légaux en vigueur. 
        Nous encourageons chaque lecteur à partager ses retours d'expérience via la section commentaires afin d'enrichir continuellement ce patrimoine commun du savoir médical.
      </p>
      
      <p class="signature-footer">
        <em>Document rédigé par le Comité d'Excellence Santé de la Plateforme (Re)ssource.</em>
      </p>
    </div>
  `;

  const images = [
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1505751172107-167e411516e6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800"
  ];

  for (let i = 0; i < 30; i++) {
    const randomUser = userList[Math.floor(Math.random() * userList.length)];
    const randomType = typeList[Math.floor(Math.random() * typeList.length)];
    const randomCat = catList[Math.floor(Math.random() * catList.length)];
    const randomImg = images[Math.floor(Math.random() * images.length)];

    const res = await prisma.resource.create({
      data: {
        title: resourceTitles[i],
        description: `Un dossier complet et structuré sur ${resourceTitles[i].toLowerCase()}, incluant les recommandations officielles du Ministère de la Santé.`,
        content: generateRichContent(resourceTitles[i]),
        imageUrl: randomImg,
        userId: randomUser.id,
        typeId: randomType.id,
        categoryId: randomCat.id,
        isDrafted: false,
        isSuspended: false,
      }
    });

    // 6. SEED COMMENTS (5 per resource)
    const commentContents = [
      "Excellent dossier, très utile pour ma pratique quotidienne.",
      "Merci pour ces précisions, le cadre légal était flou pour moi.",
      "Est-ce que des mises à jour sont prévues pour le semestre prochain ?",
      "Je recommande la lecture de ce document à tous mes collègues.",
      "Informations très claires et bien structurées. Bravo !",
      "Serait-il possible d'avoir une version imprimable de ce guide ?",
      "Le retour d'expérience terrain est très pertinent ici.",
      "Un sujet crucial trop souvent négligé dans nos services.",
      "Merci au Ministère pour cette mise au point nécessaire.",
      "Document de référence, à conserver absolument."
    ];

    for (let j = 0; j < 5; j++) {
      const commentUser = userList[Math.floor(Math.random() * userList.length)];
      await prisma.comment.create({
        data: {
          content: commentContents[Math.floor(Math.random() * commentContents.length)],
          userId: commentUser.id,
          resourceId: res.id,
        }
      });
    }
  }

  console.log('--- SEED COMPLETED SUCCESSFULLY ---');
}

main()
  .catch((e) => {
    console.error('SEED ERROR:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
