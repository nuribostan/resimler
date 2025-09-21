const sampleData = {
  products: [
    {
      name: "Taşlı Kalp Gurmet Bileklik",
      slug: "tasli-kalp-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/3.png",
      ],
      metalType: "Altın",
      metalWeight: "2.80",
      carat: "14",
      categoryId: "3763981d-7e18-4903-9511-a0280ea601a9",
      color: "Sarı",
    },

    {
      name: "Mineli Yıldız Gurmet Bileklik",
      slug: "mineli-yildiz-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/4.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/7.png",
      ],
      metalType: "Altın",
      metalWeight: "6.20",
      carat: "14",
      categoryId: "3763981d-7e18-4903-9511-a0280ea601a9",
      color: "Pembe",
    },

    {
      name: "Mini Çiçekli Gurmet Bileklik",
      slug: "mini-cicekli-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/8.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/10.png",
      ],
      metalType: "Altın",
      metalWeight: "3.06",
      carat: "14",
      categoryId: "3763981d-7e18-4903-9511-a0280ea601a9",
      color: "Sarı",
    },

    {
      name: "Tokalı Gurmet Bileklik-M",
      slug: "tokali-gurmet-bileklik-m",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/11.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/15.png",
      ],
      metalType: "Altın",
      metalWeight: "12.53",
      carat: "14",
      categoryId: "3763981d-7e18-4903-9511-a0280ea601a9",
      color: "Sarı",
    },

    {
      name: "Tokalı Gurmet Bileklik",
      slug: "tokali-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/16.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/20.png",
      ],
      metalType: "Altın",
      metalWeight: "9.42",
      carat: "14",
      categoryId: "3763981d-7e18-4903-9511-a0280ea601a9",
      color: "Sarı",
    },
  ],
};

export default sampleData;
