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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/2.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/3.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/6.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/10.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/14.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/18.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/22.png",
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
      color: "Sarı",
      W,
    },

    {
      name: "Kalpli Balıksırtı Bileklik",
      slug: "kalpli-baliksirti-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/26.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/29.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/balik_sirti/32.png",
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

    {
      name: "Dorika Dizilim Bileklik",
      slug: "dorika-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/1.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/3.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/8.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/11.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/14.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/18.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/21.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/26.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/30.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/dorika/32.png",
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

    {
      name: "Yaprak Sallantılı Halhal",
      slug: "yaprak-sallantili-halhal",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/3.png",
      ],
      metalType: "Altın",
      metalWeight: "1.55",
      carat: "14",
      categoryId: "a0b1f10c-759f-49f3-b190-b80f51c57c00",
      color: "Sarı",
    },

    {
      name: "Firuzeli Kutup Yıldızı Halhal",
      slug: "firuzeli-kutup-yildizi-halhal",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/4.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/5.png",
      ],
      metalType: "Altın",
      metalWeight: "1.13",
      carat: "14",
      categoryId: "a0b1f10c-759f-49f3-b190-b80f51c57c00",
      color: "Mavi",
    },

    {
      name: "Küçük Renkli Taşlı Halhal",
      slug: "kucuk-renkli-tasli-halhal",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/6.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/8.png",
      ],
      metalType: "Altın",
      metalWeight: "3.29",
      carat: "14",
      categoryId: "a0b1f10c-759f-49f3-b190-b80f51c57c00",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Sallantılı Halhal",
      slug: "renkli-tasli-sallantili-halhal",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/halhal/10.png",
      ],
      metalType: "Altın",
      metalWeight: "3.73",
      carat: "14",
      categoryId: "a0b1f10c-759f-49f3-b190-b80f51c57c00",
      color: "Sarı",
    },

    {
      name: "Taşlı Kalp Gurmet Bileklik",
      slug: "tasli-kalp-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/1.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/4.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/8.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/11.png",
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
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/hallow/16.png",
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

    {
      name: "Harfli Gurmet Bileklik",
      slug: "harfli-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/5.png",
      ],
      metalType: "Altın",
      metalWeight: "6.86",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Sarı",
    },

    {
      name: "Su Yolu Harfli Bileklik",
      slug: "su-yolu-harfli-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/6.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/9.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.94",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Beyaz",
    },

    {
      name: "İtalik Harfli Bileklik",
      slug: "italik-harfli-bileklik-1",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/10.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/11.png",
      ],
      metalType: "Altın",
      metalWeight: "11",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Sarı",
    },

    {
      name: "İtalik Harfli Bileklik",
      slug: "italik-harfli-bileklik-2",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/12.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/13.png",
      ],
      metalType: "Altın",
      metalWeight: "13.27",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Sarı",
    },

    {
      name: "Taşlı İsim Yazılı Bileklik",
      slug: "tasli-isim-yazili-bileklik-1",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/15.png",
      ],
      metalType: "Altın",
      metalWeight: "11.64",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Sarı",
    },

    {
      name: "İsim Yazılı Bileklik",
      slug: "isim-yazili-bileklik-1",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/16.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/harfli/17.png",
      ],
      metalType: "Altın",
      metalWeight: "11.24",
      carat: "14",
      categoryId: "f731c42d-7322-4b8d-accd-1e62e51fe5e7",
      color: "Sarı",
    },

    {
      name: "Kare Detaylı Bismark Bileklik",
      slug: "kare-detayli-bismark-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/4.png",
      ],
      metalType: "Altın",
      metalWeight: "4.48",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Pembe Taşlı Zincir Mix Bileklik",
      slug: "pembe-tasli-zincir-mix-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/8.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Pembe",
    },

    {
      name: "Kırmızı Mineli Balık Bileklik",
      slug: "kiraz-mineli-balik-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/12.png",
      ],
      metalType: "Altın",
      metalWeight: "1.54",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Kırmızı",
    },

    {
      name: "Kırmızı Mineli Tasarım Bileklik",
      slug: "kiraz-mineli-tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/13.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/13.png",
      ],
      metalType: "Altın",
      metalWeight: "2.70",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Kırmızı",
    },

    {
      name: "Target Bileklik",
      slug: "target-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/15.png",
      ],
      metalType: "Altın",
      metalWeight: "2.12",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Dorikalı Yonca Bileklik",
      slug: "dorikali-yonca-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/16.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/16.png",
      ],
      metalType: "Altın",
      metalWeight: "2.29",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Semilla Bileklik",
      slug: "semilla-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/17.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/17.png",
      ],
      metalType: "Altın",
      metalWeight: "2.34",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Renkli Kalpli Top Top Bileklik Mavi",
      slug: "renkli-kalpli-top-top-bileklik-mavi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/24.png",
      ],
      metalType: "Altın",
      metalWeight: "2.30",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Renkli Kalpli Top Top Bileklik Kırmızı",
      slug: "renkli-kalpli-top-top-bileklik-kirmizi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/24.png",
      ],
      metalType: "Altın",
      metalWeight: "2.32",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Kırmızı",
    },

    {
      name: "Renkli Kalpli Top Top Bileklik Yeşil",
      slug: "renkli-kalpli-top-top-bileklik-yesil",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/24.png",
      ],
      metalType: "Altın",
      metalWeight: "2.32",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Yeşil",
    },

    {
      name: "Lacivert Göz Çubuklu Bileklik",
      slug: "lacivert-goz-cubuklu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/25.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/27.png",
      ],
      metalType: "Altın",
      metalWeight: "1.90",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Lacivert",
    },

    {
      name: "Beyaz Yoncalı Zincir Bileklik",
      slug: "beyaz-yoncali-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/28.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/31.png",
      ],
      metalType: "Altın",
      metalWeight: "1.44",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Beyaz",
    },

    {
      name: "Piano Bileklik",
      slug: "piano-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/33.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/35.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/36.png",
      ],
      metalType: "Altın",
      metalWeight: "1.62",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Siyah",
    },

    {
      name: "Su Yolu Ataç Mix Bileklik",
      slug: "su-yolu-atac-mix-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/37.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/38.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/39.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/40.png",
      ],
      metalType: "Altın",
      metalWeight: "2.34",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Üç Renkli Silindir Dorika Bileklik",
      slug: "uc-renkli-silindir-dorika-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/41.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/41.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/42.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/43.png",
      ],
      metalType: "Altın",
      metalWeight: "2.18",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Mini Çiçek Zincir Bileklik",
      slug: "mini-cicek-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/44.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/45.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/46.png",
      ],
      metalType: "Altın",
      metalWeight: "1.56",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Mini Lotus Zincir Bileklik",
      slug: "mini-lotus-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/47.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/48.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/49.png",
      ],
      metalType: "Altın",
      metalWeight: "1.54",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Güneş Bileklik",
      slug: "gunes-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/50.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/52.png",
      ],
      metalType: "Altın",
      metalWeight: "2.16",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Yıldızlı Çubuk Bileklik",
      slug: "yildizli-cubuk-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/53.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/53.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/55.png",
      ],
      metalType: "Altın",
      metalWeight: "2",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Kalpli Top Zincir Bileklik",
      slug: "kalpli-top-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/56.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/56.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/57.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/58.png",
      ],
      metalType: "Altın",
      metalWeight: "2.54",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Turtle Bileklik",
      slug: "turtle-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/59.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/59.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/61.png",
      ],
      metalType: "Altın",
      metalWeight: "2.14",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Turkuaz Göz Çubuklu Bileklik",
      slug: "turkuaz-goz-cubuklu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/62.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/62.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/63.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/64.png",
      ],
      metalType: "Altın",
      metalWeight: "1.94",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Yıldızlı Burgu Bileklik",
      slug: "yildizli-burgu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/65.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/67.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/68.png",
      ],
      metalType: "Altın",
      metalWeight: "2.83",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Alya Bileklik",
      slug: "alya-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/69.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/70.png",
      ],
      metalType: "Altın",
      metalWeight: "2.60",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Çubuklu Yonca Bileklik",
      slug: "cubuklu-yonca-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/71.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/71.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/72.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/73.png",
      ],
      metalType: "Altın",
      metalWeight: "3.20",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Kare Dizilim Bileklik",
      slug: "kare-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/74.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/75.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/76.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/77.png",
      ],
      metalType: "Altın",
      metalWeight: "4.60",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Mini Taşlı Kalp Bileklik",
      slug: "mini-tasli-kalp-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/78.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/78.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/79.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/80.png",
      ],
      metalType: "Altın",
      metalWeight: "1.90",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Dokulu Çubuk Zincir Bileklik",
      slug: "dokulu-cubuk-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/81.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/83.png",
      ],
      metalType: "Altın",
      metalWeight: "3.11",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Mini Çiçekli Gurmet Bileklik",
      slug: "mini-cicekli-gurmet-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/84.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/84.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/85.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/86.png",
      ],
      metalType: "Altın",
      metalWeight: "3.06",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Fil Plaka Bileklik",
      slug: "fil-plaka-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/87.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/87.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/88.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/89.png",
      ],
      metalType: "Altın",
      metalWeight: "2.74",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Fatımanın Eli Bileklik",
      slug: "fatimanin-eli-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/90.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/90.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/91.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/92.png",
      ],
      metalType: "Altın",
      metalWeight: "2.40",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Renkli Toplu Dokulu Plaka Bileklik",
      slug: "renkli-toplu-dokulu-plaka-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/93.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/93.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/94.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/95.png",
      ],
      metalType: "Altın",
      metalWeight: "2.24",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "İncili Kapsül Bileklik",
      slug: "inci-kapsul-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/96.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/96.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/97.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/98.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/99.png",
      ],
      metalType: "Altın",
      metalWeight: "2.12",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Siyah",
    },

    {
      name: "Taşlı Dalgalı Zincir Bileklik",
      slug: "tasli-dalgali-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/100.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/100.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/101.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/102.png",
      ],
      metalType: "Altın",
      metalWeight: "1.90",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Çubuklu Güneş Bileklik",
      slug: "cubuklu-gunes-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/103.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/103.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/104.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/105.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/106.png",
      ],
      metalType: "Altın",
      metalWeight: "1.83",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Kalp Atışı Bileklik",
      slug: "kalp-atisi-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/107.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/107.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/108.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/109.png",
      ],
      metalType: "Altın",
      metalWeight: "1.84",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Beyaz",
      slug: "renkli-mineli-cubuk-bileklik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/110.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/110.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/111.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/112.png",
        ,
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Beyaz",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Lacivert",
      slug: "renkli-mineli-cubuk-bileklik-lacivert",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/113.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/113.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/114.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/115.png",
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Lacivert",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Turuncu",
      slug: "renkli-mineli-cubuk-bileklik-turuncu",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/116.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/116.png",
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Turuncu",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Kırmızı",
      slug: "renkli-mineli-cubuk-bileklik-kirmizi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/117.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/117.png",
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Kırmızı",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Mavi",
      slug: "renkli-mineli-cubuk-bileklik-mavi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/118.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/118.png",
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Renkli Mineli Çubuk Bileklik Pembe",
      slug: "renkli-mineli-cubuk-bileklik-pembe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/119.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/119.png",
      ],
      metalType: "Altın",
      metalWeight: "1.46",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Pembe",
    },

    {
      name: "Mini Oval Dizilim Bileklik",
      slug: "mini-oval-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/121.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/121.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/122.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/123.png",
      ],
      metalType: "Altın",
      metalWeight: "1.50",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Dorikalı İnci Bileklik",
      slug: "dorikali-inci-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/124.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/124.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/125.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/126.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/127.png",
      ],
      metalType: "Altın",
      metalWeight: "3.04",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Beyaz",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Siyah",
      slug: "renkli-mineli-silindir-bileklik-siyah",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/128.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/128.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/129.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/130.png",
      ],
      metalType: "Altın",
      metalWeight: "2.30",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Siyah",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Pembe",
      slug: "renkli-mineli-silindir-bileklik-pembe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/131.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/131.png",
      ],
      metalType: "Altın",
      metalWeight: "2.16",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Pembe",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Kırmızı",
      slug: "renkli-mineli-silindir-bileklik-kirmizi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/132.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/132.png",
      ],
      metalType: "Altın",
      metalWeight: "1.91",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Kırmızı",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Mavi",
      slug: "renkli-mineli-silindir-bileklik-mavi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/133.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/133.png",
      ],
      metalType: "Altın",
      metalWeight: "1.94",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Lacivert",
      slug: "renkli-mineli-silindir-bileklik-lacivert",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/134.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/134.png",
      ],
      metalType: "Altın",
      metalWeight: "2.20",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Lacivert",
    },

    {
      name: "Renkli Mineli Silindir Bileklik Pembe",
      slug: "renkli-mineli-silindir-bileklik-pembe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/135.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/135.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/136.png",
      ],
      metalType: "Altın",
      metalWeight: "2.16",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Pembe",
    },

    {
      name: "Firuze Taşlı Rose Bileklik",
      slug: "firuze-tasli-rose-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/137.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/137.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/138.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/139.png",
      ],
      metalType: "Altın",
      metalWeight: "1.12",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Mavi",
    },

    {
      name: "Kalp Sallantılı Halka Bileklik",
      slug: "kalp-sallantili-halka-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/140.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/140.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/141.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/142.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/143.png",
      ],
      metalType: "Altın",
      metalWeight: "2",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Pul Pul Bileklik-Rose",
      slug: "pul-pul-bileklik-rose",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/144.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/144.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/145.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/146.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/147.png",
      ],
      metalType: "Rose Altın",
      metalWeight: "3.18",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "İncili Kar Tanesi Bileklik",
      slug: "inci-kar-tanesi-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/150.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/150.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/151.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/152.png",
      ],
      metalType: "Altın",
      metalWeight: "1.34",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Zincir Bileklik 02",
      slug: "zincir-bileklik-02",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/153.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/153.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/154.png",
      ],
      metalType: "Altın",
      metalWeight: "3.22",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Zincir Bileklik",
      slug: "zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/155.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/155.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/156.png",
      ],
      metalType: "Altın",
      metalWeight: "3.28",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Ezme Burgu Bileklik",
      slug: "ezme-burgu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/157.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/157.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/158.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/159.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/160.png",
      ],
      metalType: "Altın",
      metalWeight: "2.64",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Taşlı Halka Sıralı Bileklik",
      slug: "tasli-halka-sirali-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/162.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/162.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/163.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/164.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/165.png",
      ],
      metalType: "Altın",
      metalWeight: "4.15",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Taş Bantlı Dalgalı Bileklik",
      slug: "tas-bantli-dalgalı-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/166.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/166.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/167.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/168.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/169.png",
      ],
      metalType: "Altın",
      metalWeight: "5.32",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Dokulu Oval Dizilim Bileklik",
      slug: "dokulu-oval-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/170.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/170.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/171.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/172.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/173.png",
      ],
      metalType: "Altın",
      metalWeight: "4.20",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Dokulu Dikdörtgen Dizilim Bileklik",
      slug: "dokulu-dikdörtgen-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/174.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/174.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/175.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/176.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/minimal/177.png",
      ],
      metalType: "Altın",
      metalWeight: "4",
      carat: "14",
      categoryId: "fa461310-faae-4c38-8a09-c9a53e0aa775",
      color: "Sarı",
    },

    {
      name: "Taşlı Nazar Boncuklu Bileklik",
      slug: "tasli-nazar-boncuklu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/5.png",
      ],
      metalType: "Altın",
      metalWeight: "15.64",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Sarı",
    },

    {
      name: "Taşlı Nazar Su Yolu Bileklik",
      slug: "tasli-nazar-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/6.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/10.png",
      ],
      metalType: "Altın",
      metalWeight: "9.43",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Beyaz",
    },

    {
      name: "Göz Balıksırtı Bileklik",
      slug: "goz-baliksirtı-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/11.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/14.png",
      ],
      metalType: "Altın",
      metalWeight: "3.97",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Sarı",
    },

    {
      name: "Gözlü Para Bileklik",
      slug: "gozlu-para-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/15.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/18.png",
      ],
      metalType: "Altın",
      metalWeight: "6.63",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Sarı",
    },

    {
      name: "Çivili Göz Bileklik",
      slug: "civili-goz-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/19.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/20.png",
      ],
      metalType: "Altın",
      metalWeight: "10.39",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Sarı",
    },

    {
      name: "Kalp Kilit Bileklik",
      slug: "kalp-kilit-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/nazar_boncuklu/23.png",
      ],
      metalType: "Altın",
      metalWeight: "2.67",
      carat: "14",
      categoryId: "df36c14e-f404-47c7-8320-6c6119599169",
      color: "Sarı",
    },

    {
      name: "Su Yolu & Singapur Bileklik",
      slug: "su-yolu-singapur-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/4.png",
      ],
      metalType: "Altın",
      metalWeight: "5",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Piramit & Su Yolu Bileklik",
      slug: "piramit-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/8.png",
      ],
      metalType: "Altın",
      metalWeight: "5",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "V Dizilim & Su Yolu Bileklik",
      slug: "v-dizilim-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/12.png",
      ],
      metalType: "Altın",
      metalWeight: "4.73",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Yarım Tur Su Yolu Bileklik",
      slug: "yarim-tur-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/13.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/13.png",
      ],
      metalType: "Altın",
      metalWeight: "2.90",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Kare Tasarım Su Yolu Bileklik",
      slug: "kare-tasarim-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/17.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "11.22",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Karşılıklı Taşlı Su Yolu Bileklik",
      slug: "karsilikli-tasli-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/20.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/21.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "8",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Bagetli Su Yolu Bileklik",
      slug: "bagetli-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/22.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/24.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.98",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Çift Sıra Su Yolu Bileklik",
      slug: "cift-sira-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/25.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/27.png",
      ],
      metalType: "Altın",
      metalWeight: "6.02",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Altıgen Dizilim Su Yolu Bileklik",
      slug: "altigen-dizilim-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/28.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/30.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "5.95",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Renkli Taşlı Su Yolu Bileklik - Sade",
      slug: "renkli-tasli-su-yolu-bileklik-sade",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/31.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/31.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/32.png",
      ],
      metalType: "Altın",
      metalWeight: "2.94",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Su Yolu Bileklik - Siyah",
      slug: "renkli-tasli-su-yolu-bileklik-siyah",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/33.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/34.png",
      ],
      metalType: "Altın",
      metalWeight: "3.15",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Siyah",
    },

    {
      name: "Renkli Taşlı Su Yolu Bileklik - Lacivert",
      slug: "renkli-tasli-su-yolu-bileklik-lacivert",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/35.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/35.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/36.png",
      ],
      metalType: "Altın",
      metalWeight: "2.63",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Lacivert",
    },

    {
      name: "Renkli Taşlı Su Yolu Bileklik - Yeşil",
      slug: "renkli-tasli-su-yolu-bileklik-yesil",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/37.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/38.png",
      ],
      metalType: "Altın",
      metalWeight: "2.74",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Yeşil",
    },

    {
      name: "Renkli Taşlı Su Yolu Bileklik - Mor",
      slug: "renkli-tasli-su-yolu-bileklik-mor",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/39.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/39.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/40.png",
      ],
      metalType: "Altın",
      metalWeight: "2.88",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Mor",
    },

    {
      name: "Pembe Su Yolu Bileklik",
      slug: "pembe-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/41.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/41.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/42.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/43.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/44.png",
      ],
      metalType: "Altın",
      metalWeight: "2.40",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Pembe",
    },

    {
      name: "Yeşil Su Yolu Bileklik",
      slug: "yesil-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/45.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/45.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/46.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/48.png",
      ],
      metalType: "Altın",
      metalWeight: "2.60",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Yeşil",
    },

    {
      name: "Su Yolu Bileklik 11",
      slug: "su-yolu-bileklik-11",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/49.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/49.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/52.png",
      ],
      metalType: "Altın",
      metalWeight: "6.50",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Su Yolu Bileklik 09",
      slug: "su-yolu-bileklik-09",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/54.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/55.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/56.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/57.png",
      ],
      metalType: "Altın",
      metalWeight: "2.75",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Siyah",
    },

    {
      name: "Çubuklu Su Yolu Bileklik",
      slug: "cubuklu-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/59.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/59.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/61.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/62.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "5.77",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Taşlı Nazar Su Yolu Bileklik",
      slug: "tasli-nazar-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/64.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/64.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/66.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/67.png",
      ],
      metalType: "Altın",
      metalWeight: "9.43",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Mavi",
    },

    {
      name: "Taşlı Göz Su Yolu Bileklik",
      slug: "tasli-goz-su-yolu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/69.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/70.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/71.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/72.png",
      ],
      metalType: "Altın",
      metalWeight: "8",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Mavi",
    },

    {
      name: "Mavi Mineli Su Yolu",
      slug: "mavi-mineli-su-yolu",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/73.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/73.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/75.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/76.png",
      ],
      metalType: "Altın",
      metalWeight: "3.27",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Mavi",
    },

    {
      name: "Su Yolu Bileklik-Sarı",
      slug: "su-yolu-bileklik-sari",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/77.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/77.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/78.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/79.png",
      ],
      metalType: "Altın",
      metalWeight: "3.12",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Sarı",
    },

    {
      name: "Su Yolu Harfli Bileklik",
      slug: "su-yolu-harfli-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/80.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/80.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/su_yolu/83.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.94",
      carat: "14",
      categoryId: "5e2e8108-2082-4952-a92f-2a67f95c745b",
      color: "Beyaz",
    },

    {
      name: "Linea Bileklik",
      slug: "linea-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/4.png",
      ],
      metalType: "Altın",
      metalWeight: "10.17",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Başak Tasarım Bileklik",
      slug: "basak-tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/8.png",
      ],
      metalType: "Altın",
      metalWeight: "6.58",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Bear Bileklik",
      slug: "bear-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/12.png",
      ],
      metalType: "Altın",
      metalWeight: "8.33",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Yeşil",
    },

    {
      name: "Yonca Dizilim Bismark Bileklik",
      slug: "yonca-dizilim-bismark-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/13.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/16.png",
      ],
      metalType: "Altın",
      metalWeight: "6.74",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Çiçek & Ağaç Charmlı Bileklik",
      slug: "cicek-agac-charimli-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/17.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/20.png",
      ],
      metalType: "Altın",
      metalWeight: "7.97",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kutup Yıldızlı Tasarım Bileklik",
      slug: "kutup-yildizli-tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/24.png",
      ],
      metalType: "Altın",
      metalWeight: "6.68",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Rook Bileklik",
      slug: "rook-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/25.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/27.png",
      ],
      metalType: "Altın",
      metalWeight: "8.41",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Charmlı Doç Zincir Bileklik",
      slug: "charimli-doc-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/28.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/31.png",
      ],
      metalType: "Altın",
      metalWeight: "7.89",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "V Dizilim Bismark Bileklik",
      slug: "v-dizilim-bismark-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/35.png",
      ],
      metalType: "Altın",
      metalWeight: "6.43",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kapsül Bileklik",
      slug: "kapsul-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/35.png",
      ],
      metalType: "Altın",
      metalWeight: "14.36",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Çizgili Blok Bileklik",
      slug: "cizgili-blok-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/36.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/36.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/38.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/39.png",
      ],
      metalType: "Altın",
      metalWeight: "9.50",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Mızrak Bileklik",
      slug: "tasli-mizrak-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/40.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/40.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/41.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/42.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/43.png",
      ],
      metalType: "Altın",
      metalWeight: "14.84",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Tasarım Hallow Bileklik",
      slug: "tasarim-hallow-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/44.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/45.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/46.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/47.png",
      ],
      metalType: "Altın",
      metalWeight: "16.92",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Lacivert Taşlı Andre Bileklik",
      slug: "lacivert-tasli-andre-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/48.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/48.png",
      ],
      metalType: "Altın",
      metalWeight: "15.85",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Lacivert",
    },

    {
      name: "Pembe Taşlı Andre Bileklik",
      slug: "pembe-tasli-andre-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/49.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/49.png",
      ],
      metalType: "Altın",
      metalWeight: "15.90",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Pembe",
    },

    {
      name: "Taşlı Doç Zincir Bileklik",
      slug: "tasli-doc-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/50.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/52.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/53.png",
      ],
      metalType: "Altın",
      metalWeight: "6.85",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taş Şeritli Snake Bileklik",
      slug: "tas-seritli-snake-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/54.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/55.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/56.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/57.png",
      ],
      metalType: "Altın",
      metalWeight: "7.26",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kordon Bileklik",
      slug: "kordon-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/58.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/58.png",
      ],
      metalType: "Altın",
      metalWeight: "6.86",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Doç Zincir Bileklik",
      slug: "renkli-tasli-doc-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/59.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/59.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/61.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/62.png",
      ],
      metalType: "Altın",
      metalWeight: "7.06",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Kemer Bileklik",
      slug: "tasli-kemer-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/64.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/64.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/66.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/67.png",
      ],
      metalType: "Altın",
      metalWeight: "9",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Çizgili Bileklik",
      slug: "cizgili-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/68.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/68.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/70.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/71.png",
      ],
      metalType: "Altın",
      metalWeight: "6.16",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Üç Sıra Daire Dizilim Bileklik",
      slug: "uc-sira-daire-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/72.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/72.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/73.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/75.png",
      ],
      metalType: "Altın",
      metalWeight: "7.08",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Lacivert Taşlı Asimetrik Bileklik",
      slug: "lacivert-tasli-asimetrik-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/76.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/76.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/77.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/78.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/79.png",
      ],
      metalType: "Altın",
      metalWeight: "6.26",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Mavi",
    },

    {
      name: "Yeşil Taşlı Asimetrik Bileklik",
      slug: "yesil-tasli-asimetrik-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/80.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/80.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/83.png",
      ],
      metalType: "Altın",
      metalWeight: "5.73",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Yeşil",
    },

    {
      name: "Salsa Bileklik",
      slug: "salsa-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/93.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/94.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/95.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/96.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/97.png",
      ],
      metalType: "Altın",
      metalWeight: "5.73",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kalpli Tasarım Bileklik",
      slug: "kalpli-tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/99.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/99.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/100.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/101.png",
      ],
      metalType: "Altın",
      metalWeight: "5.70",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Verev Bileklik",
      slug: "verev-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/102.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/102.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/103.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/104.png",
      ],
      metalType: "Altın",
      metalWeight: "6.90",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kavala Bileklik",
      slug: "kavala-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/105.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/105.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/106.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/107.png",
      ],
      metalType: "Altın",
      metalWeight: "6.60",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Daire Prizma Bileklik",
      slug: "daire-prizma-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/111.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/111.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/112.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/113.png",
      ],
      metalType: "Altın",
      metalWeight: "5.90",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Beyaz Mineli Greek Desen Bileklik",
      slug: "beyaz-mineli-greek-desen-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/114.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/114.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/115.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/116.png",
      ],
      metalType: "Altın",
      metalWeight: "6.53",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kalp Nişanı Bileklik",
      slug: "kalp-nisani-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/117.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/117.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/118.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/119.png",
      ],
      metalType: "Altın",
      metalWeight: "3.54",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Çubuk Sıralı Bileklik",
      slug: "tasli-cubuk-sirali-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/120.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/120.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/121.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/122.png",
      ],
      metalType: "Altın",
      metalWeight: "6.20",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Yıldız Dizilim Bileklik",
      slug: "tasli-yildiz-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/123.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/123.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/124.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/125.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/126.png",
      ],
      metalType: "Altın",
      metalWeight: "6.02",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Silindir Tasarım Bileklik",
      slug: "tasli-silindir-tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/127.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/127.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/128.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/129.png",
      ],
      metalType: "Altın",
      metalWeight: "10.16",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Petek Dizilim Bileklik",
      slug: "tasli-petek-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/130.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/130.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/131.png",
      ],
      metalType: "Altın",
      metalWeight: "5.49",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Greek Desen Bileklik",
      slug: "greek-desen-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/135.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/135.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/136.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/137.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/138.png",
      ],
      metalType: "Altın",
      metalWeight: "6.70",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Top Top Bileklik",
      slug: "top-top-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/139.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/139.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/140.png",
      ],
      metalType: "Altın",
      metalWeight: "4.40",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Top Top Bileklik",
      slug: "tasli-top-top-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/141.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/141.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/142.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/143.png",
      ],
      metalType: "Altın",
      metalWeight: "4.65",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Mineli Yonca Dokulu Ataç Bileklik",
      slug: "mineli-yonca-dokulu-atac-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/144.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/144.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/145.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/146.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/147.png",
      ],
      metalType: "Altın",
      metalWeight: "7.20",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Piramit Bileklik",
      slug: "piramit-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/148.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/148.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/149.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/150.png",
      ],
      metalType: "Altın",
      metalWeight: "7.74",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Petek Dizilim Bileklik",
      slug: "petek-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/151.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/151.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/152.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/153.png",
      ],
      metalType: "Altın",
      metalWeight: "4.55",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kemik Bileklik",
      slug: "kemik-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/154.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/154.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/155.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/156.png",
      ],
      metalType: "Altın",
      metalWeight: "4.90",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Plaka Bileklik",
      slug: "tasli-plaka-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/157.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/157.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/158.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/159.png",
      ],
      metalType: "Altın",
      metalWeight: "3.70",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Başak Bileklik",
      slug: "tasli-basak-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/160.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/160.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/161.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/162.png",
      ],
      metalType: "Altın",
      metalWeight: "6.12",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Tokalı T Zincir Bileklik",
      slug: "tasli-tokali-t-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/163.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/163.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/164.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/165.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/166.png",
      ],
      metalType: "Altın",
      metalWeight: "12.24",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Başak Bileklik",
      slug: "basak-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/167.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/167.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/168.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/169.png",
      ],
      metalType: "Altın",
      metalWeight: "4.62",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Puzzle Bileklik",
      slug: "tasli-puzzle-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/170.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/170.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/171.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/172.png",
      ],
      metalType: "Altın",
      metalWeight: "9.80",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Charmlı Kalp Kilit Bileklik",
      slug: "charimli-kalp-kilit-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/173.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/173.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/174.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/175.png",
      ],
      metalType: "Altın",
      metalWeight: "9.01",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Viyana Zincir Bileklik",
      slug: "viyana-zincir-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/176.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/176.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/177.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/178.png",
      ],
      metalType: "Altın",
      metalWeight: "3.44",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı V Dizilim Bileklik",
      slug: "tasli-v-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/179.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/179.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/180.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/181.png",
      ],
      metalType: "Altın",
      metalWeight: "12.30",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Bagetli Yılan Derisi Bileklik",
      slug: "bagetli-yilan-derisi-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/182.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/182.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/183.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/184.png",
      ],
      metalType: "Altın",
      metalWeight: "7.62",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Yıldız Dizilim Bileklik",
      slug: "yildiz-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/186.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/186.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/188.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/189.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/190.png",
      ],
      metalType: "Altın",
      metalWeight: "5.88",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Renkli Mineli Toplu Bileklik - Yeşil",
      slug: "renkli-mineli-toplu-bileklik-yesil",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/191.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/191.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/192.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/193.png",
      ],
      metalType: "Altın",
      metalWeight: "5.91",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Yeşil",
    },

    {
      name: "Renkli Mineli Toplu Bileklik - Siyah",
      slug: "renkli-mineli-toplu-bileklik-siyah",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/194.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/194.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/195.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/196.png",
      ],
      metalType: "Altın",
      metalWeight: "5.95",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Siyah",
    },

    {
      name: "Renkli Mineli Toplu Bileklik - Mavi",
      slug: "renkli-mineli-toplu-bileklik-mavi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/197.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/197.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/198.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/199.png",
      ],
      metalType: "Altın",
      metalWeight: "5.95",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Mavi",
    },

    {
      name: "Koni Dizilim Bileklik",
      slug: "koni-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/200.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/200.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/201.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/202.png",
      ],
      metalType: "Altın",
      metalWeight: "8.70",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Yıldız Sıralı Bileklik",
      slug: "tasli-yildiz-sirali-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/203.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/203.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/204.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/205.png",
      ],
      metalType: "Altın",
      metalWeight: "6.12",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Tetris Bileklik",
      slug: "tetris-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/206.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/206.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/207.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/208.png",
      ],
      metalType: "Altın",
      metalWeight: "4.71",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Roza Bileklik",
      slug: "tasli-roza-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/209.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/209.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/210.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/211.png",
      ],
      metalType: "Altın",
      metalWeight: "8.17",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Top Top Dizilim Bileklik",
      slug: "top-top-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/212.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/212.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/213.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/214.png",
      ],
      metalType: "Altın",
      metalWeight: "7.80",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Prizma Dizilim Bileklik",
      slug: "tasli-prizma-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/215.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/215.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/216.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/217.png",
      ],
      metalType: "Altın",
      metalWeight: "10.30",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Dikdörtgen Pullu Bileklik",
      slug: "dikdortgen-pullu-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/218.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/218.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/219.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/220.png",
      ],
      metalType: "Altın",
      metalWeight: "5.16",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Dantel Bileklik",
      slug: "dantel-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/221.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/221.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/222.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/223.png",
      ],
      metalType: "Altın",
      metalWeight: "10.54",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Çubuk Dizilim Bileklik",
      slug: "cubuk-dizilim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/224.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/224.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/225.png",
      ],
      metalType: "Altın",
      metalWeight: "5.23",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Pembe Beyaz Taşlı Sıra Bileklik",
      slug: "pembe-beyaz-tasli-sira-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/226.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/226.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/227.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/228.png",
      ],
      metalType: "Altın",
      metalWeight: "10.02",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Pembe",
    },

    {
      name: "Yeşil Beyaz Taşlı Sıra Bileklik",
      slug: "yesil-beyaz-tasli-sira-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/229.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/229.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/230.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/231.png",
      ],
      metalType: "Altın",
      metalWeight: "9.92",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Yeşil",
    },

    {
      name: "Mızrak Bileklik",
      slug: "mizrak-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/232.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/232.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/233.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/234.png",
      ],
      metalType: "Altın",
      metalWeight: "11.39",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Mavi Mineli Kordon Bileklik",
      slug: "mavi-mineli-kordon-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/235.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/235.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/236.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/237.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/238.png",
      ],
      metalType: "Altın",
      metalWeight: "7.04",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Mavi",
    },

    {
      name: "Toplu Trapez Bileklik",
      slug: "toplu-trapez-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/239.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/239.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/240.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/241.png",
      ],
      metalType: "Altın",
      metalWeight: "6.68",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Tasarım Bileklik",
      slug: "tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/242.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/242.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/243.png",
      ],
      metalType: "Altın",
      metalWeight: "19.16",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Kordon Bileklik",
      slug: "kordon-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/244.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/244.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/245.png",
      ],
      metalType: "Altın",
      metalWeight: "8.76",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Tasarım Bileklik",
      slug: "tasarim-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/246.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/246.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/247.png",
      ],
      metalType: "Altın",
      metalWeight: "11.80",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },

    {
      name: "Taşlı Üçgen Bileklik",
      slug: "tasli-ucgen-bileklik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/248.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/248.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bileklik/trend/249.png",
      ],
      metalType: "Altın",
      metalWeight: "9.82",
      carat: "14",
      categoryId: "c2b33614-2d46-437b-aeba-a6243f897dfb",
      color: "Sarı",
    },
  ],
};

export default sampleData;
