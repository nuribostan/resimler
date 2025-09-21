const sampleData = {
  products: [
    {
      name: "Balıksırtı Bileklik",
      slug: "baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/2.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/1.png",
      ],
      metalType: "2 mm Altın",
      metalWeight: "2.30",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Sevilla Bileklik",
      slug: "sevilla-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/3.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/5.png",
      ],
      metalType: "Altın",
      metalWeight: "5.90",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Toplu Dorikalı Balıksırtı Bileklik",
      slug: "toplu-dorikali-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/6.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/9.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Davut Yıldızlı Balıksırtı Bileklik",
      slug: "davut-yildizli-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/10.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/13.png",
      ],
      metalType: "Altın",
      metalWeight: "3.38",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Lemi Balıksırtı Bileklik",
      slug: "lemi-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/17.png",
      ],
      metalType: "Altın",
      metalWeight: "4.70",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Kutup Yıldızlı Balıksırtı Bileklik",
      slug: "kutup-yildizli-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/20.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/21.png",
      ],
      metalType: "Altın",
      metalWeight: "5.95",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Renkli Dorikalı Balıksırtı Bileklik",
      slug: "renkli-dorikali-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/22.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/24.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/25.png",
      ],
      metalType: "Altın",
      metalWeight: "2.24",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",W
    },

    {
      name: "Kalpli Balıksırtı Bileklik",
      slug: "kalpli-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/26.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/28.png",
      ],
      metalType: "Altın",
      metalWeight: "3.50",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Toplu Balıksırtı Bileklik",
      slug: "toplu-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/29.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/31.png",
      ],
      metalType: "Altın",
      metalWeight: "4.12",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },

    {
      name: "Alin Bileklik-Lacivert",
      slug: "alin-bileklik-lacivert",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/34.png",
      ],
      metalType: "Altın",
      metalWeight: "5.88",
      carat: "14",
      categoryId: "4549e35d-fa2f-4285-84bb-a1bf5f5ed109",
      color: "Sarı",
    },
  ],
};

export default sampleData;
