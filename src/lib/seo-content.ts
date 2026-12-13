import type { Locale } from "./types";

type Block = { heading: string; paragraphs: string[] };

/** Long-form, keyword-rich copy that helps search engines understand each page. */
export const SEO_COPY: Record<"home" | "sofas" | "collection", Record<Locale, Block>> = {
  home: {
    ka: {
      heading: "რბილი ავეჯი თბილისში — დივნები და კუთხის დივნები შეკვეთით",
      paragraphs: [
        "MAGNOLIA არის ქართული რბილი ავეჯის ბრენდი, რომელიც ამზადებს თანამედროვე დივნებს, კუთხის დივნებსა და სავარძლებს თბილისში. თითოეული მოდელი იქმნება მყარი ხის კარკასით, მაღალი სიმკვრივის შემავსებლით და პრემიუმ ქსოვილებით — ბუკლე, შენილი, ველვეტი.",
        "შეგიძლიათ აირჩიოთ ფერი, ქსოვილი და ზომა თქვენი მისაღები ოთახის მიხედვით. ავეჯის მიწოდება თბილისის მასშტაბით უფასოა, რეგიონებში კი ხელმისაწვდომი ტარიფით. დაგვიკავშირდით კონსულტაციისთვის WhatsApp-ზე ან ტელეფონით.",
      ],
    },
    en: {
      heading: "Soft furniture in Tbilisi — sofas and corner sofas made to order",
      paragraphs: [
        "MAGNOLIA is a Georgian soft furniture brand crafting modern sofas, corner sofas and armchairs in Tbilisi. Every piece is built on a solid wood frame with high-density cushioning and premium fabrics such as bouclé, chenille and velvet.",
        "Choose the colour, fabric and size that suit your living room. Delivery is free anywhere in Tbilisi and available across Georgia. Contact us on WhatsApp or by phone for a free consultation.",
      ],
    },
    ru: {
      heading: "Мягкая мебель в Тбилиси — диваны и угловые диваны на заказ",
      paragraphs: [
        "MAGNOLIA — грузинский бренд мягкой мебели: современные диваны, угловые диваны и кресла, изготовленные в Тбилиси. Каждая модель — это каркас из массива дерева, наполнитель высокой плотности и премиальные ткани: букле, шенилл, велюр.",
        "Выберите цвет, ткань и размер под свою гостиную. Доставка по Тбилиси бесплатная, по всей Грузии — по доступному тарифу. Свяжитесь с нами в WhatsApp или по телефону для бесплатной консультации.",
      ],
    },
  },
  sofas: {
    ka: {
      heading: "დივნები თბილისში",
      paragraphs: [
        "MAGNOLIA-ს დივნების კოლექციაში ერთად თავმოყრილია კუთხისა და კლასიკური დივნების მოდელები — მყარი ხის კარკასით, სიმკვრივითა და პრემიუმ ქსოვილებით.",
        "ყველა დივანი შესაძლებელია დამზადდეს ინდივიდუალური ზომითა და ფერით. მიწოდება თბილისის მასშტაბით უფასოა, რეგიონებში კი ხელმისაწვდომი ტარიფით.",
      ],
    },
    en: {
      heading: "Sofas in Tbilisi — corner, modular and straight models",
      paragraphs: [
        "The MAGNOLIA sofa collection brings corner, modular and straight models together in one place — solid wood frames, high-density cushioning and premium fabrics such as bouclé, chenille and velvet.",
        "Every sofa can be made to your own size and colour. Delivery is free anywhere in Tbilisi and available across Georgia.",
      ],
    },
    ru: {
      heading: "Диваны в Тбилиси — угловые, модульные и прямые модели",
      paragraphs: [
        "В коллекции диванов MAGNOLIA собраны вместе угловые, модульные и прямые модели — каркас из массива дерева, наполнитель высокой плотности и премиальные ткани: букле, шенилл, велюр.",
        "Любой диван можно изготовить по индивидуальным размерам и в нужном цвете. Доставка по Тбилиси бесплатная, по всей Грузии — по доступному тарифу.",
      ],
    },
  },
  collection: {
    ka: {
      heading: "MAGNOLIA-ს რბილი ავეჯის სრული კოლექცია",
      paragraphs: [
        "დაათვალიერეთ ყველა მოდელი: კუთხის დივნები, კლასიკური დივნები და სავარძლები. ყველა ნივთი მზადდება საქართველოში და შესაძლებელია მოერგოს თქვენს ინტერიერს ფერით, ქსოვილითა და ზომით.",
      ],
    },
    en: {
      heading: "The complete MAGNOLIA soft furniture collection",
      paragraphs: [
        "Browse every model: corner sofas, straight sofas and armchairs. Each piece is made in Georgia and can be tailored to your interior in colour, fabric and size.",
      ],
    },
    ru: {
      heading: "Полная коллекция мягкой мебели MAGNOLIA",
      paragraphs: [
        "Смотрите все модели: угловые и прямые диваны, кресла. Каждое изделие производится в Грузии и может быть адаптировано под ваш интерьер по цвету, ткани и размеру.",
      ],
    },
  },
};
