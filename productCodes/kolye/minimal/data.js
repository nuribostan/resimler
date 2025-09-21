const sampleData = {
  products: [
    {
      name: "Yıldız Zincir Mix Kolye",
      slug: "yıldız-zincir-mix-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/4.png",
      ],
      metalType: "Altın",
      metalWeight: "1.90",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Kalp Zincir Mix Kolye",
      slug: "kalp-zincir-mix-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/8.png",
      ],
      metalType: "Altın",
      metalWeight: "2.05",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taşlı Damla Kafes Kolye",
      slug: "tasli-damla-kafes-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/12.png",
      ],
      metalType: "Altın",
      metalWeight: "2.15",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Çubuklu Burgu Kolye",
      slug: "cubuklu-burgu-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/13.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/16.png",
      ],
      metalType: "Altın",
      metalWeight: "4.46",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Damla Sallantılı Kolye",
      slug: "damla-sallantili-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/17.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/20.png",
      ],
      metalType: "Altın",
      metalWeight: "2.50",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Çubuklu Bismark Kolye",
      slug: "cubuklu-bismark-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/24.png",
      ],
      metalType: "Altın",
      metalWeight: "3.40",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Siyah",
    },

    {
      name: "Toplu Daire Kolye",
      slug: "toplu-daire-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/25.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/28.png",
      ],
      metalType: "Altın",
      metalWeight: "2.36",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Pervane Çiçek Kolye",
      slug: "pervane-cicek-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/29.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/31.png",
      ],
      metalType: "Altın",
      metalWeight: "2.03",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Dorikalı Yıldız Kolye",
      slug: "dorikalı-yildiz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/34.png",
      ],
      metalType: "Altın",
      metalWeight: "2.12",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Sarmaşık Kolye",
      slug: "sarmasik-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/35.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/35.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/36.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/38.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/39.png",
      ],
      metalType: "Altın",
      metalWeight: "3.01",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Mavi",
    },

    {
      name: "Pati Kolye",
      slug: "pati-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/40.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/40.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/41.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/42.png",
      ],
      metalType: "Altın",
      metalWeight: "1.47",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Toplu Yıldız Kolye",
      slug: "toplu-yildiz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/43.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/43.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/45.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/46.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Zincir Sallantılı Fiyonk Kolye",
      slug: "zincir-sallantili-fiyonk-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/47.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/48.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/49.png",
      ],
      metalType: "Altın",
      metalWeight: "1.93",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taş Sıralı Yıldız Kolye",
      slug: "tas-sirali-yildiz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/50.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/52.png",
      ],
      metalType: "Altın",
      metalWeight: "2.14",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taşlı Halka Kolye",
      slug: "tasli-halka-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/53.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/53.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/55.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/56.png",
      ],
      metalType: "Altın",
      metalWeight: "2.19",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Shine Kolye",
      slug: "shine-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/57.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/57.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/58.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/59.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/60.png",
      ],
      metalType: "Altın",
      metalWeight: "3.66",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Şimşek Kolye",
      slug: "simsek-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/65.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/66.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/67.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/68.png",
      ],
      metalType: "Altın",
      metalWeight: "3.20",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taş Sıralı Ay Kolye",
      slug: "tas-sirali-ay-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/69.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/70.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/71.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/72.png",
      ],
      metalType: "Altın",
      metalWeight: "2.14",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taş ve Damla Sallantılı Kolye",
      slug: "tas-ve-damla-sallantili-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/73.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/73.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/75.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/76.png",
      ],
      metalType: "Altın",
      metalWeight: "4.75",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Salsa Kolye",
      slug: "salsa-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/77.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/77.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/78.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/79.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/80.png",
      ],
      metalType: "Altın",
      metalWeight: "2.48",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Renkli Küp Kolye",
      slug: "renkli-kup-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/81.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/83.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/84.png",
      ],
      metalType: "Altın",
      metalWeight: "4.73",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Fiyonk Kolye",
      slug: "ay-yildiz-plaka-kolye-ucu",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/85.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/85.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/86.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/87.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/88.png",
      ],
      metalType: "Altın",
      metalWeight: "2.68",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Vintage Kilit Kolye",
      slug: "vintage-kilit-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/93.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/93.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/94.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/95.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/96.png",
      ],
      metalType: "Altın",
      metalWeight: "3.90",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taş Sallantılı Kolye",
      slug: "tas-sallantili-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/97.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/97.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/98.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/99.png",
      ],
      metalType: "Altın",
      metalWeight: "3.80",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Kartanesi Kolye",
      slug: "kartanesi-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/100.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/100.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/101.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/102.png",
      ],
      metalType: "Altın",
      metalWeight: "1.86",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Damla Taşlı Kolye-Beyaz",
      slug: "damla-tasli-kolye-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/103.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/103.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/104.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/105.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.52",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Beyaz",
    },

    {
      name: "Fil Kolye",
      slug: "fil-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/106.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/106.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/107.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/108.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/109.png",
      ],
      metalType: "Altın",
      metalWeight: "1.29",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Falling Star Kolye",
      slug: "falling-star-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/110.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/110.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/111.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/112.png",
      ],
      metalType: "Altın",
      metalWeight: "1.97",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Göz Güneşi Kolye",
      slug: "göz-güneşi-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/113.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/113.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/114.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/115.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/116.png",
      ],
      metalType: "Altın",
      metalWeight: "3.12",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Işılay Kolye",
      slug: "isilay-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/117.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/117.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/118.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/119.png",
      ],
      metalType: "Altın",
      metalWeight: "3.12",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Star Kolye",
      slug: "star-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/120.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/120.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/121.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/122.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/123.png",
      ],
      metalType: "Altın",
      metalWeight: "2.39",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Tektaşlı Mini Top Kolye",
      slug: "tektaasli-mini-top-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/124.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/124.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/125.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/126.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.04",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Beyaz",
    },

    {
      name: "Mini Taşlı Kirpik Kolye",
      slug: "mini-tasli-kirpik-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/127.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/127.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/128.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/129.png",
      ],
      metalType: "Altın",
      metalWeight: "1.55",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Plaka Kolye",
      slug: "plaka-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/130.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/130.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/131.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/132.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "İncili Topuz Kolye",
      slug: "incili-topuz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/133.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/133.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/134.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/135.png",
      ],
      metalType: "Altın",
      metalWeight: "2.60",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Feraye Kolye",
      slug: "feraye-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/136.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/136.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/137.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/138.png",
      ],
      metalType: "Altın",
      metalWeight: "2.23",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Güneş Kolye",
      slug: "güneş-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/139.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/139.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/140.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/141.png",
      ],
      metalType: "Altın",
      metalWeight: "2.32",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Güneş Kolye",
      slug: "güneş-kolye-2",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/142.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/142.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/143.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/144.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/145.png",
      ],
      metalType: "Altın",
      metalWeight: "1.80",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Etnik Kolye",
      slug: "etnik-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/146.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/146.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/147.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/148.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Kılıç Kolye",
      slug: "kiliç-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/149.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/149.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/150.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/151.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/152.png",
      ],
      metalType: "Altın",
      metalWeight: "2.37",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Sade İnci Kolye",
      slug: "sade-inci-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/153.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/153.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/154.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/155.png",
      ],
      metalType: "Altın",
      metalWeight: "1.44",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "İnci Sallantılı Kalp Kolye",
      slug: "inci-sallantili-kalp-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/156.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/156.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/157.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/158.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/159.png",
      ],
      metalType: "Altın",
      metalWeight: "1.92",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "İnci Kolye",
      slug: "inci-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/160.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/160.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/161.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/162.png",
      ],
      metalType: "Altın",
      metalWeight: "1.43",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Bagetli Halka Kolye",
      slug: "bagetli-halka-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/163.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/163.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/164.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/165.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/166.png",
      ],
      metalType: "Altın",
      metalWeight: "1.98",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Yıldız Kilit Kolye",
      slug: "yildiz-kilit-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/167.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/167.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/168.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/169.png",
      ],
      metalType: "Altın",
      metalWeight: "2.01",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Alya Kolye",
      slug: "alya-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/170.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/170.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/171.png",
      ],
      metalType: "Altın",
      metalWeight: "2.13",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Cadı Kolye",
      slug: "cadi-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/172.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/172.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/173.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/174.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/175.png",
      ],
      metalType: "Altın",
      metalWeight: "3.33",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Siyah",
    },

    {
      name: "Firuze Damla Kolye",
      slug: "firuze-damla-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/176.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/176.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/177.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/178.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/179.png",
      ],
      metalType: "Altın",
      metalWeight: "1.40",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Mavi",
    },

    {
      name: "Sarmaşık Kolye",
      slug: "sarmasik-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/180.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/180.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/181.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/182.png",
      ],
      metalType: "Altın",
      metalWeight: "1.50",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Kalpli Mini Ataç Kolye",
      slug: "kalpli-minimal-atac-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/183.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/183.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/184.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/185.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/186.png",
      ],
      metalType: "Altın",
      metalWeight: "2.92",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Horse Kolye",
      slug: "horse-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/187.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/187.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/188.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/189.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/190.png",
      ],
      metalType: "Altın",
      metalWeight: "1.84",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Lacivert Mineli Kalp Kilit Kolye",
      slug: "lacivert-mineli-kalp-kilit-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/191.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/191.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/192.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/193.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/194.png",
      ],
      metalType: "Altın",
      metalWeight: "2.01",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Lacivert",
    },

    {
      name: "Kedi Kolye",
      slug: "kedi-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/195.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/195.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/196.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/197.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/198.png",
      ],
      metalType: "Altın",
      metalWeight: "2.04",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Çiçek Sarkıtlı Kolye",
      slug: "cicek-sarkitli-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/199.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/199.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/200.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/201.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/202.png",
      ],
      metalType: "Altın",
      metalWeight: "2.48",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Zikzak Kolye",
      slug: "renkli-tasli-zikzak-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/203.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/203.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/204.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/205.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/206.png",
      ],
      metalType: "Altın",
      metalWeight: "1.74",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Balık Kılçığı Kolye",
      slug: "balik-kilci-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/207.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/207.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/208.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/209.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/210.png",
      ],
      metalType: "Altın",
      metalWeight: "2.50",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Kalpli Taşlı Ok Kolye",
      slug: "kalpli-tasli-ok-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/211.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/211.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/212.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/213.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/214.png",
      ],
      metalType: "Altın",
      metalWeight: "1.70",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Düğümlü İnci Tria Kolye",
      slug: "düğümlü-inci-tria-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/215.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/215.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/216.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/217.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/218.png",
      ],
      metalType: "Altın",
      metalWeight: "2.04",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taşlı Arı Kolye",
      slug: "tasli-ari-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/219.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/219.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/220.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/221.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/222.png",
      ],
      metalType: "Altın",
      metalWeight: "1.72",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Taşlı Arı Kolye",
      slug: "tasli-ari-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/226.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/226.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/227.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/228.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/229.png",
      ],
      metalType: "Altın",
      metalWeight: "2.34",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Rose Tektaş Kolye",
      slug: "rose-tektas-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/230.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/230.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/231.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/232.png",
      ],
      metalType: "Altın",
      metalWeight: "1.78",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Rose",
    },

    {
      name: "Arı Kolye",
      slug: "ari-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/233.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/233.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/234.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/235.png",
      ],
      metalType: "Altın",
      metalWeight: "1.40",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Dörtgen Kolye",
      slug: "renkli-tasli-dortgen-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/236.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/236.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/237.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/238.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/239.png",
      ],
      metalType: "Altın",
      metalWeight: "1.83",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Sarı",
    },

    {
      name: "Rose Hayat Ağacı Kolye",
      slug: "rose-hayat-agaci-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/240.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/240.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/241.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/242.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/minimal/243.png",
      ],
      metalType: "Altın",
      metalWeight: "2.79",
      carat: "14",
      categoryId: "be2822dd-2860-4846-972a-e0e1be137d6c",
      color: "Rose",
    },
  ],
};

export default sampleData;
