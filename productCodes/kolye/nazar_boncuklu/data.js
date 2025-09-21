const sampleData = {
  products: [
    {
      name: "Gözlü Doç Zincir Kolye",
      slug: "gozlu-doc-zincir-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/3.png",
      ],
      metalType: "Altın",
      metalWeight: "1.90",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Sarı",
    },

    {
      name: "Gözlü Zincir Kolye",
      slug: "gozlu-zincir-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/4.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/6.png",
      ],
      metalType: "Altın",
      metalWeight: "4.10",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Sarı",
    },

    {
      name: "Üç Gözlü Zincir Kolye",
      slug: "uc-gozlu-zincir-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/7.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/9.png",
      ],
      metalType: "Altın",
      metalWeight: "3.80",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Sarı",
    },

    {
      name: "Lacivert Göz Kolye",
      slug: "lacivert-goz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/10.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/13.png",
      ],
      metalType: "Altın",
      metalWeight: "3.84",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Lacivert",
    },

    {
      name: "Nazar Boncuklu Kolye",
      slug: "nazar-boncuklu-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/17.png",
      ],
      metalType: "Altın",
      metalWeight: "2.86",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Sarı",
    },

    {
      name: "Mavi Kalp Kolye",
      slug: "mavi-kalp-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/20.png",
      ],
      metalType: "Altın",
      metalWeight: "3.64",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Mavi",
    },

    {
      name: "Mavi Göz Kolye",
      slug: "mavi-goz-kolye",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kolye/nazar_boncuklu/23.png",
      ],
      metalType: "Altın",
      metalWeight: "3.40",
      carat: "14",
      categoryId: "dbe4fb5f-c7c6-452c-b13d-2ae662afe21d",
      color: "Sarı",
    },
  ],
};

export default sampleData;
