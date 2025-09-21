const sampleData = {
  products: [
    {
      name: "Dorika Dizilim Bileklik",
      slug: "dorika-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/2.png",
      ],
      metalType: "Altın",
      metalWeight: "2.90",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "Tek Sıra Dorika Bileklik",
      slug: "tek-sira-dorika-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/3.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/6.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "4.48",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Beyaz",
    },

    {
      name: "Tek Sıra Dorika Bileklik-2",
      slug: "tek-sira-dorika-bileklik-2",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/8.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/10.png",
      ],
      metalType: "Altın",
      metalWeight: "4.24",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "Tek Sıra Dorika Bileklik-3",
      slug: "tek-sira-dorika-bileklik-3",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/11.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/13.png",
      ],
      metalType: "Rose Altın",
      metalWeight: "3.47",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "İki Sıra Dorika Bileklik",
      slug: "iki-sira-dorika-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/17.png",
      ],
      metalType: "Rose Altın",
      metalWeight: "7.20",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "3 Sıra Dorika Bileklik",
      slug: "3-sira-dorika-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/20.png",
      ],
      metalType: "Altın",
      metalWeight: "9.36",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "3 Sıra Dorika Bileklik 2",
      slug: "3-sira-dorika-bileklik-2",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/24.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/25.png",
      ],
      metalType: "Rose Altın",
      metalWeight: "8.18",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "Sarmal Dorika Bileklik",
      slug: "sarmal-dorika-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/26.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/29.png",
      ],
      metalType: "Altın",
      metalWeight: "10.96",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },

    {
      name: "Küp Bileklik-Beyaz",
      slug: "kup-bileklik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/30.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/31.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "5.88",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Beyaz",
    },

    {
      name: "Dorikalı Küp Bileklik",
      slug: "dorikali-kup-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/33.png",
      ],
      metalType: "Altın",
      metalWeight: "5.16",
      carat: "14",
      categoryId: "7e31408b-24a2-4c05-8f0b-1f5dbb188b3a",
      color: "Sarı",
    },
  ],
};

export default sampleData;
