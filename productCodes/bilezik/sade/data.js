const sampleData = {
  products: [
    {
      name: "Prizma Bilezik Sarı",
      slug: "prizma-bilezik-sari",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/3.png",
      ],
      metalType: "Altın",
      metalWeight: "7.11",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Prizma Bilezik Rose",
      slug: "prizma-bilezik-rose",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/4.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/6.png",
      ],
      metalType: "Altın",
      metalWeight: "7.02",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Rose",
    },

    {
      name: "Prizma Bilezik Beyaz",
      slug: "prizma-bilezik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/7.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/9.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "7.09",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Beyaz",
    },

    {
      name: "Dokulu Bilezik",
      slug: "dokulu-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/10.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/11.png",
      ],
      metalType: "Altın",
      metalWeight: "5.65",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Kemik Bilezik-M",
      slug: "kemik-bilezik-m",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/12.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/14.png",
      ],
      metalType: "Altın",
      metalWeight: "8.65",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Kemik Bilezik-S",
      slug: "kemik-bilezik-s",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/15.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/18.png",
      ],
      metalType: "Altın",
      metalWeight: "6.26",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Badem Bilezik",
      slug: "badem-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/19.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/20.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/22.png",
      ],
      metalType: "Altın",
      metalWeight: "7.94",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Yonca Tria Bilezik",
      slug: "Yonca Tria Bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/23.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/24.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/26.png",
      ],
      metalType: "Altın",
      metalWeight: "7.22",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Çizgili Node Bilezik",
      slug: "çizgili-node-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/27.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/29.png",
      ],
      metalType: "Altın",
      metalWeight: "7.29",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Top Top Bilezik-Beyaz",
      slug: "top-top-bilezik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/30.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/31.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/32.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "6.63",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Beyaz",
    },

    {
      name: "Prizmalı Küp Bilezik",
      slug: "prizmalı-küp-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/33.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/35.png",
      ],
      metalType: "Altın",
      metalWeight: "10.36",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Top Top Bilezik-Sarı",
      slug: "top-top-bilezik-sari",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/36.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/36.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/38.png",
      ],
      metalType: "Altın",
      metalWeight: "6.61",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Dövme Bilezik Beyaz",
      slug: "dövme-bilezik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/43.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/43.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/45.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "6.56",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Beyaz",
    },

    {
      name: "Dövme Bilezik Sarı",
      slug: "dövme-bilezik-sari",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/46.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/46.png",
      ],
      metalType: "Altın",
      metalWeight: "6.40",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Burgulu Bilezik",
      slug: "burgulu-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/47.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/48.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/49.png",
      ],
      metalType: "Altın",
      metalWeight: "7",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Sonsuzluk Dizilim Bilezik",
      slug: "sonsuzluk-dizilim-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/50.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/51.png",
      ],
      metalType: "Altın",
      metalWeight: "5.04",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Aralıklı Prizma Bilezik",
      slug: "aralikli-prizma-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/52.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/52.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/53.png",
      ],
      metalType: "Altın",
      metalWeight: "8.30",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Fil Bilezik",
      slug: "fil-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/54.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/55.png",
      ],
      metalType: "Altın",
      metalWeight: "3.30",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Firuzeli Göz Bilezik",
      slug: "firuzeli-goz-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/56.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/56.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/57.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/58.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/59.png",
      ],
      metalType: "Altın",
      metalWeight: "3.80",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "İnci Tria Bilezik",
      slug: "inci-tria-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/60.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/61.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/62.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/63.png",
      ],
      metalType: "Altın",
      metalWeight: "3.45",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Gemici Geçmeli Bilezik",
      slug: "gemici-gecmeli-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/64.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/64.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/66.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/67.png",
      ],
      metalType: "Altın",
      metalWeight: "5.94",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Zincir Detaylı Bombeli Bilezik",
      slug: "zincir-detayli-bombeli-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/69.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/70.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/71.png",
      ],
      metalType: "Altın",
      metalWeight: "11.58",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Tel Düğüm Bilezik",
      slug: "tel-düğüm-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/72.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/72.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/73.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/75.png",
      ],
      metalType: "Altın",
      metalWeight: "3.84",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Tel Burgu Bilezik",
      slug: "tel-burgu-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/77.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/77.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/76.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/78.png",
      ],
      metalType: "Altın",
      metalWeight: "4.65",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Midye Bilezik",
      slug: "midye-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/81.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/79.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/80.png",
      ],
      metalType: "Altın",
      metalWeight: "8.25",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },

    {
      name: "Süzme Oval Dizilim Bilezik",
      slug: "suzme-oval-dizilim-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/84.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/84.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/sade/85.png",
      ],
      metalType: "Altın",
      metalWeight: "7.73",
      carat: "14",
      categoryId: "2ac40342-b26d-418d-8794-8e3754c1e237",
      color: "Sarı",
    },
  ],
};

export default sampleData;
