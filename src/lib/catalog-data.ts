import type { StoreData } from './types';
import imgCloud from '@/assets/products/sofa-cloud-beige.webp.asset.json';
import imgIvory from '@/assets/products/sofa-ivory-boucle-set.webp.asset.json';
import imgGraphite from '@/assets/products/sofa-graphite-oak.webp.asset.json';
import imgEspresso from '@/assets/products/sofa-espresso-oak.webp.asset.json';
import imgPearl from '@/assets/products/sofa-pearl-boucle-corner.webp.asset.json';

const now = '2026-12-12T17:00:00.000Z';

export const STORE: StoreData = {
  categories: [
    {
      id: 'cat-sofas',
      slug: 'sofas',
      name: {
        ka: 'დივნები',
        en: 'Sofas',
        ru: 'Прямые диваны',
      },
      cardDescription: {
        ka: 'ყველა დივანი ერთ ადგილას - კუთხის და კლასიკური მოდელები რბილი ბუკლესა და პრემიუმ ქსოვილებით',
        en: 'Every sofa in one place — corner, modular and straight models in bouclé and soft chenille',
        ru: 'Все диваны в одном месте — угловые, модульные и прямые модели в обивке букле и шенилл',
      },
      description: {
        ka: 'ყველა დივანი ერთ ადგილას — კუთხისა და კლასიკური მოდელები რბილი ბუკლესა და პრემიუმ ქსოვილებით',
        en: 'Every sofa in one place — corner, modular and straight models in bouclé and soft chenille',
        ru: 'Все диваны в одном месте — угловые, модульные и прямые модели в обивке букле и шенилл',
      },
      image: imgIvory.url,
      sortOrder: 1,
    },
    {
      id: 'cat-other',
      slug: 'other',
      name: {
        ka: 'სხვა რბილი ავეჯი',
        en: 'Other Soft Furniture',
        ru: 'Другая мягкая мебель',
      },
      description: {
        ka: 'პუფები, დეკორატიული ბალიშები და ინდივიდუალური შეკვეთები',
        en: 'Ottomans, sphere accent cushions, and bespoke upholstered pieces',
        ru: 'Пуфы, декоративные подушки и мебель по индивидуальным размерам',
      },
      image: imgPearl.url,
      sortOrder: 4,
    },
  ],
  products: [
    {
      id: 'prod-cloud-beige',
      slug: 'magnolia-cloud-beige-corner',
      name: {
        ka: 'Magnolia Cloud — კრემისფერი კუთხის დივანი',
        en: 'Magnolia Cloud — Beige L-Shaped Corner Sofa',
        ru: 'Magnolia Cloud — Бежевый угловой диван',
      },
      description: {
        ka: 'ღრმა, ღრუბლისებრი დასაჯდომი ნაწილი, რბილი მომრგვალებული ფორმები და ნაზი კრემისფერი შენილის ქსოვილი. მოყვება კომპლექტში არსებული კვადრატული და სფერული დეკორატიული ბალიშები.',
        en: 'Generously proportioned L-shaped corner sofa with cloud-tufted seating, sculpted rounded armrests, and warm cream chenille upholstery. Includes matching square and sphere accent pillows.',
        ru: 'Глубокий угловой диван с мягкой стёжкой, плавными округлыми формами и обивкой из нежного кремового шенилла. В комплекте квадратные и сферические декоративные подушки.',
      },
      category: 'sofas',
      images: [imgCloud.url],
      dimensions: '295 × 185 × 82 სმ',
      fabrics: [
        { ka: 'პრემიუმ შენილი', en: 'Premium Chenille', ru: 'Премиальный шенилл' },
        { ka: 'რბილი ველვეტი', en: 'Soft Velvet', ru: 'Мягкий вельвет' },
        { ka: 'ბუკლე', en: 'Bouclé', ru: 'Букле' },
      ],
      colors: [
        { name: { ka: 'თბილი კრემისფერი', en: 'Warm Cream', ru: 'Тёплый кремовый' }, hex: '#E5DDD0' },
        { name: { ka: 'ქვიშისფერი ტაუპე', en: 'Sand Taupe', ru: 'Песочный тауп' }, hex: '#B5A899' },
      ],
      availability: 'in_stock',
      featured: true,
      bestseller: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'prod-ivory-boucle-set',
      slug: 'magnolia-ivory-boucle-sofa-set',
      name: {
        ka: 'Magnolia Ivory — თეთრი ბუკლეს დივანი და სავარძელი',
        en: 'Magnolia Ivory — Bouclé Sofa & Lounge Armchair Set',
        ru: 'Magnolia Ivory — Диван и кресло из белого букле',
      },
      description: {
        ka: 'ფაქტურული სპილოსძვლისფერი ბუკლეს ქსოვილით შესრულებული ფართო დივანი და სრულზომიანი რბილი სავარძელი. იდეალურია ნათელი, მინიმალისტური ინტერიერისთვის.',
        en: 'Architectural four-seater sofa paired with an oversized lounge armchair in tactile ivory bouclé. Designed with deep channel-tufted cushions and wide sculpted arms.',
        ru: 'Просторный прямой диван и глубокое кресло в фактурной ткани букле цвета слоновой кости. Идеально гармонируют в светлом современном интерьере.',
      },
      category: 'sofas',
      images: [imgIvory.url],
      dimensions: 'დივანი: 250 × 105 × 80 სმ | სავარძელი: 115 × 105 × 80 სმ',
      fabrics: [
        { ka: 'იტალიური ბუკლე', en: 'Italian Bouclé', ru: 'Итальянское букле' },
        { ka: 'ტედი ქსოვილი', en: 'Teddy Fleece', ru: 'Ткань тедди' },
      ],
      colors: [
        { name: { ka: 'სპილოსძვლისფერი', en: 'Ivory White', ru: 'Слоновая кость' }, hex: '#F4F1EA' },
        { name: { ka: 'ტერაკოტა (აქცენტი)', en: 'Terracotta Accent', ru: 'Терракотовый акцент' }, hex: '#B8542D' },
      ],
      availability: 'in_stock',
      featured: true,
      bestseller: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'prod-graphite-oak',
      slug: 'magnolia-graphite-oak-corner',
      name: {
        ka: 'Magnolia Graphite — ნაცრისფერი დივანი მუხის თაროთი',
        en: 'Magnolia Graphite — Charcoal Corner Sofa with Oak Shelf',
        ru: 'Magnolia Graphite — Графитовый угловой диван с полкой',
      },
      description: {
        ka: 'მუქი გრაფიტისფერი ქსოვილი კონტრასტული თეთრი კანტითა და ჩაშენებული ნატურალური მუხის ხის გვერდითა თაროთი. ფუნქციური დიზაინი და სათავსო სივრცე ყოველდღიური კომფორტისთვის.',
        en: 'Charcoal woven upholstery accented with crisp white piping and an integrated natural oak side shelf. Features a deep tufted chaise lounge and discreet pull-out storage.',
        ru: 'Тёмно-графитовый диван с контрастным белым кантом и встроенной боковой полкой из натурального дуба. Глубокая оттоманка со стёжкой и удобным бельевым ящиком.',
      },
      category: 'sofas',
      images: [imgGraphite.url],
      dimensions: '275 × 175 × 85 სმ',
      fabrics: [
        { ka: 'მკვრივი ნაქსოვი ქსოვილი', en: 'Textured Woven Fabric', ru: 'Плотная рогожка' },
        { ka: 'ლაქებისგან დაცული ქსოვილი', en: 'Easy-Clean Performance', ru: 'Антивандальная ткань' },
      ],
      colors: [
        { name: { ka: 'გრაფიტისფერი', en: 'Charcoal Graphite', ru: 'Графитовый' }, hex: '#4B4E52' },
        { name: { ka: 'ნატურალური მუხა', en: 'Natural Oak', ru: 'Натуральный дуб' }, hex: '#B88B58' },
      ],
      availability: 'in_stock',
      featured: true,
      bestseller: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'prod-espresso-oak',
      slug: 'magnolia-espresso-oak-corner',
      name: {
        ka: 'Magnolia Espresso — ყავისფერი დივანი ხის თაროთი',
        en: 'Magnolia Espresso — Brown Corner Sofa with Oak Shelf',
        ru: 'Magnolia Espresso — Шоколадный угловой диван с полкой',
      },
      description: {
        ka: 'მდიდარი ესპრესო ყავისფერი კუთხის დივანი ღია ცისფერი კანტით, ნატურალური ხის დეკორატიული პანელით და ჩაშენებული გვერდითა თაროთი. ელეგანტური კომბინაცია კომფორტისა და პრაქტიკულობის.',
        en: 'Rich espresso brown upholstery finished with powder-blue piping, a warm oak side insert, and a functional side shelf. Balanced proportions for both lounging and entertaining.',
        ru: 'Насыщенный шоколадно-коричневый диван с нежно-голубым кантом, вставкой из натурального дуба и встроенной боковой полочкой. Гармония уюта и практичности.',
      },
      category: 'sofas',
      images: [imgEspresso.url],
      dimensions: '275 × 175 × 85 სმ',
      fabrics: [
        { ka: 'მკვრივი ნაქსოვი ქსოვილი', en: 'Textured Woven Fabric', ru: 'Плотная рогожка' },
        { ka: 'მატი ველვეტი', en: 'Matte Velvet', ru: 'Матовый велюр' },
      ],
      colors: [
        { name: { ka: 'ესპრესო ყავისფერი', en: 'Espresso Brown', ru: 'Эспрессо' }, hex: '#4A3830' },
        { name: { ka: 'ცისფერი კანტი', en: 'Powder Blue Piping', ru: 'Голубой кант' }, hex: '#8CA8C4' },
      ],
      availability: 'made_to_order',
      featured: false,
      bestseller: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'prod-pearl-boucle-corner',
      slug: 'magnolia-pearl-boucle-corner',
      name: {
        ka: 'Magnolia Pearl — მარგალიტისფერი ბუკლეს კუთხის დივანი',
        en: 'Magnolia Pearl — Ivory Bouclé L-Shaped Corner Sofa',
        ru: 'Magnolia Pearl — Угловой диван из жемчужного букле',
      },
      description: {
        ka: 'მარგალიტისფერი ბუკლეს მოდულური კუთხის დივანი ღრმა, რბილი სეგმენტებითა და დაბალი მონოლითური სილუეტით. თანამედროვე სკულპტურული ფორმა მაქსიმალური რელაქსაციისთვის.',
        en: 'Sculptural L-shaped modular corner sofa in pearl-ivory bouclé with pillowy grid-tufted seats and a grounded low-profile silhouette.',
        ru: 'Скульптурный модульный угловой диван в жемчужном букле с объёмной стёжкой и низким силуэтом для максимального расслабления.',
      },
      category: 'sofas',
      images: [imgPearl.url],
      dimensions: '310 × 210 × 78 სმ',
      fabrics: [
        { ka: 'პრემიუმ ბუკლე', en: 'Premium Bouclé', ru: 'Премиум букле' },
        { ka: 'შენილი', en: 'Soft Chenille', ru: 'Мягкий шенилл' },
      ],
      colors: [
        { name: { ka: 'მარგალიტისფერი', en: 'Pearl Ivory', ru: 'Жемчужный' }, hex: '#F2EFE9' },
        { name: { ka: 'რბილი ნაცრისფერი', en: 'Soft Stone Grey', ru: 'Светло-серый' }, hex: '#ACA8A2' },
      ],
      availability: 'in_stock',
      featured: true,
      bestseller: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'prod-ivory-boucle-armchair',
      slug: 'magnolia-ivory-boucle-armchair',
      name: {
        ka: 'Magnolia Ivory — ბუკლეს რბილი სავარძელი',
        en: 'Magnolia Ivory — Oversized Bouclé Lounge Armchair',
        ru: 'Magnolia Ivory — Широкое кресло из белого букле',
      },
      description: {
        ka: 'ფართო და ღრმა დასაჯდომი სავარძელი თეთრი ბუკლეს ქსოვილით. იდეალურად ერწყმის Magnolia-ს სხვა მოდელებს ან გამოიყენება დამოუკიდებელ აქცენტად.',
        en: 'Deep, enveloping lounge armchair upholstered in ivory bouclé. Effortlessly pairs with the Magnolia Ivory Sofa or stands alone as a sculptural reading chair.',
        ru: 'Широкое и глубокое кресло в обивке из белого букле. Прекрасно дополняет диван Magnolia Ivory или выступает самостоятельным акцентом.',
      },
      category: 'sofas',
      images: [imgIvory.url],
      dimensions: '115 × 105 × 80 სმ',
      fabrics: [
        { ka: 'იტალიური ბუკლე', en: 'Italian Bouclé', ru: 'Итальянское букле' },
      ],
      colors: [
        { name: { ka: 'სპილოსძვლისფერი', en: 'Ivory White', ru: 'Слоновая кость' }, hex: '#F4F1EA' },
      ],
      availability: 'in_stock',
      featured: false,
      bestseller: false,
      createdAt: now,
      updatedAt: now,
    },
  ],
    homepage: {
    announcement: {
      ka: 'უფასო ტრანსპორტირება თბილისის მასშტაბით • ინდივიდუალური ქსოვილების და ფერების არჩევანი',
      en: 'Complimentary delivery across Tbilisi • Custom fabric & color tailoring available',
      ru: 'Бесплатная доставка по Тбилиси • Индивидуальный подбор тканей и оттенков',
    },
    heroEyebrow: {
      ka: 'MAGNOLIA • თანამედროვე რბილი ავეჯი საქართველოში',
      en: 'MAGNOLIA • PREMIUM SOFT FURNITURE IN GEORGIA',
      ru: 'MAGNOLIA • ПРЕМИАЛЬНАЯ МЯГКАЯ МЕБЕЛЬ В ГРУЗИИ',
    },
    heroTitle: {
      ka: 'სიმშვიდე და ფორმა, რომელიც სახლს ქმნის',
      en: 'Sculpted Comfort for Timeless Living',
      ru: 'Эстетика комфорта для вашего дома',
    },
    heroSubtitle: {
      ka: 'დახვეწილი დივნები, კუთხის მოდელები და სავარძლები — შექმნილი ყოველდღიური სიმყუდროვისა და გამძლეობისთვის.',
      en: 'Architectural sofas, modular corner sectionals, and plush armchairs crafted with tactile European fabrics.',
      ru: 'Дизайнерские прямые и угловые диваны, а также мягкие кресла с безупречной эргономикой и фактурными тканями.',
    },
    heroImage: imgCloud.url,
    storyEyebrow: {
      ka: 'ბრენდის ფილოსოფია',
      en: 'THE MAGNOLIA STANDARD',
      ru: 'ФИЛОСОФИЯ БРЕНДА',
    },
    storyTitle: {
      ka: 'დეტალებზე ორიენტირებული ოსტატობა და მინიმალიზმი',
      en: 'Crafted with Warm Minimalism and Enduring Materials',
      ru: 'Тёплый минимализм и внимание к каждой детали',
    },
    storyBody: {
      ka: 'MAGNOLIA ქმნის რბილ ავეჯს, სადაც ვიზუალური სიმსუბუქე და კომფორტი ერთმანეთს ავსებს. თითოეული მოდელი გამორჩეულია სიმკვრივით, სუნთქვადი ბუკლესა და პრემიუმ ქსოვილებით და მყარი კონსტრუქციით.',
      en: 'At MAGNOLIA, every piece balances quiet architectural beauty with enveloping comfort. From high-resilience cushioning to curated bouclé, chenille, and woven fabrics, each sofa is built to anchor your living space for years.',
      ru: 'MAGNOLIA создаёт мягкую мебель, в которой визуальная лёгкость сочетается с глубокой эргономикой. Высокоэластичный наполнитель, тактильное букле и износостойкие ткани обеспечивают долговечность и ежедневный уют.',
    },
    storyImage: imgPearl.url,
    deliveryTbilisi: {
      ka: 'თბილისის მასშტაბით ტრანსპორტირება სრულიად უფასოა.',
      en: 'Free transportation and delivery anywhere within Tbilisi.',
      ru: 'Бесплатная доставка по всему Тбилиси.',
    },
    deliveryRegions: {
      ka: 'თბილისის ფარგლებს გარეთ მიწოდება ფასიანია და ტარიფი ითვლება მანძილის მიხედვით.',
      en: 'Delivery outside Tbilisi is paid and calculated according to destination distance.',
      ru: 'Доставка за пределы Тбилиси платная и рассчитывается индивидуально по расстоянию.',
    },
    showroomAddress: { ka: '', en: '', ru: '' },
    updatedAt: now,
  },
};
