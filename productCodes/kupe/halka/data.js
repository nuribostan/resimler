const sampleData = {
  products: [
    {
      name: "Firuze Toplu Halka Küpe",
      slug: "firuze-toplu-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/4.png",
      ],
      metalType: "Altın",
      metalWeight: "2.30",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Mavi",
    },

    {
      name: "Taş ve Burgu Detaylı Halka Küpe",
      slug: "tas-ve-burgu-detayli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/8.png",
      ],
      metalType: "Altın",
      metalWeight: "2.52",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Gurmet Halka Küpe",
      slug: "tasli-gurmet-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/12.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/14.png",
      ],
      metalType: "Altın",
      metalWeight: "3.96",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Yeşil Taşlı Andre Küpe",
      slug: "yesil-tasli-andre-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/15.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/16.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/17.png",
      ],
      metalType: "Altın",
      metalWeight: "4.22",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Yeşil",
    },

    {
      name: "Delikli Petek Halka Küpe",
      slug: "delikli-petek-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/20.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/21.png",
      ],
      metalType: "Altın",
      metalWeight: "2.60",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Yay Halka Küpe",
      slug: "yay-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/22.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/24.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/25.png",
      ],
      metalType: "Altın",
      metalWeight: "2.80",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "X Detaylı Halka Küpe",
      slug: "x-detayli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/26.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/28.png",
      ],
      metalType: "Altın",
      metalWeight: "5.30",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Pul Halka Küpe",
      slug: "tasli-pul-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/29.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/29.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/31.png",
      ],
      metalType: "Altın",
      metalWeight: "2.70",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Toplu Halka Küpe",
      slug: "tasli-toplu-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/32.png?updatedAt=1754223342340",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/33.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/35.png",
      ],
      metalType: "Altın",
      metalWeight: "2.33",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Top Detaylı Halka Küpe",
      slug: "top-detayli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/36.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/36.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/37.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/38.png",
      ],
      metalType: "Altın",
      metalWeight: "2.26",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Mini Burgu Halka Küpe",
      slug: "mini-burgu-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/39.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/39.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/40.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/41.png",
      ],
      metalType: "Altın",
      metalWeight: "1.66",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sion Halka Küpe",
      slug: "sion-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/42.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/42.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/43.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/45.png",
      ],
      metalType: "Altın",
      metalWeight: "3.40",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sırataşlı Kesme Halka Küpe",
      slug: "siratasli-kesme-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/46.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/46.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/48.png",
      ],
      metalType: "Altın",
      metalWeight: "2.80",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Kemik Halka Küpe",
      slug: "tasli-kemik-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/49.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/49.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/52.png",
      ],
      metalType: "Altın",
      metalWeight: "2.05",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taş Şeritli Prizma Halka Küpe",
      slug: "tas-seritli-prizma-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/53.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/53.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/55.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/56.png",
      ],
      metalType: "Altın",
      metalWeight: "3.10",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Çizgili Süzme Halka Küpe",
      slug: "cizgili-suzme-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/11.png",
      ],
      metalType: "Altın",
      metalWeight: "3.60",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Verev Taşlı Halka Küpe",
      slug: "vereve-tasli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/57.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/57.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/58.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/59.png",
      ],
      metalType: "Altın",
      metalWeight: "4.34",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Node Halka Küpe",
      slug: "tasli-node-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/60.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/61.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/62.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/63.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Tasarım Çizgili Halka Küpe",
      slug: "tasli-tasarim-cizgili-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/64.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/64.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/65.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/66.png",
      ],
      metalType: "Altın",
      metalWeight: "3.08",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sarmal Halka Küpe",
      slug: "sarmal-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/67.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/67.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/68.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/70.png",
      ],
      metalType: "Altın",
      metalWeight: "2.30",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Üç Renk Kalemli Halka Küpe",
      slug: "uc-renk-kalemli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/72.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/71.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/72.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/73.png",
      ],
      metalType: "Altın",
      metalWeight: "3.40",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Yıldız Dizilim Halka Küpe",
      slug: "yildiz-dizilim-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/74.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/74.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/75.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/76.png",
      ],
      metalType: "Altın",
      metalWeight: "2.86",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kalp Dizilim Halka Küpe",
      slug: "kalp-dizilim-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/77.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/77.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/78.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/79.png",
      ],
      metalType: "Altın",
      metalWeight: "2.90",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Çizgili Top Top Halka Küpe",
      slug: "cizgili-top-top-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/80.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/80.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/81.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/83.png",
      ],
      metalType: "Altın",
      metalWeight: "3.76",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kirpik Taşlı Halka Küpe",
      slug: "kirpik-tasli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/88.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/88.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/89.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/90.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/91.png",
      ],
      metalType: "Altın",
      metalWeight: "2",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Dörtgen Halka Küpe",
      slug: "tasli-dortgen-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/92.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/92.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/93.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/94.png",
      ],
      metalType: "Altın",
      metalWeight: "2.36",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Beyaz Dorika Halka Küpe",
      slug: "beyaz-dorika-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/95.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/95.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/96.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/97.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "2.74",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Beyaz",
    },

    {
      name: "Üç Renkli Burgu Küpe",
      slug: "uc-renkli-burgu-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/98.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/98.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/99.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/100.png",
      ],
      metalType: "Altın",
      metalWeight: "2.74",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Asimetrik Halka Küpe",
      slug: "asimetrik-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/101.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/101.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/102.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/103.png",
      ],
      metalType: "Altın",
      metalWeight: "1.91",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sırataşlı Halka Küpe",
      slug: "siratasli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/104.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/104.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/105.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/106.png",
      ],
      metalType: "Altın",
      metalWeight: "2.61",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "İkili Geçme Halka Küpe",
      slug: "ikili-gecme-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/107.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/107.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/108.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/109.png",
      ],
      metalType: "Altın",
      metalWeight: "2",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Küp Halka Küpe",
      slug: "tasli-kup-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/110.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/110.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/111.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/112.png",
      ],
      metalType: "Altın",
      metalWeight: "3.31",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Yıldızlı Mini Halka Küpe",
      slug: "yildizli-mini-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/113.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/113.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/114.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/115.png",
      ],
      metalType: "Altın",
      metalWeight: "1.82",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Dorikalı Pul Halka Küpe",
      slug: "dorikali-pul-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/116.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/116.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/117.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/118.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/119.png",
      ],
      metalType: "Altın",
      metalWeight: "2.76",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Arılı Mini Halka Küpe",
      slug: "arili-mini-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/120.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/120.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/121.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/122.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/123.png",
      ],
      metalType: "Altın",
      metalWeight: "2.22",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kokina Halka Küpe",
      slug: "kokina-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/124.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/124.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/125.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/126.png",
      ],
      metalType: "Altın",
      metalWeight: "2.42",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Viyana Zincir Küpe",
      slug: "viyana-zincir-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/127.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/127.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/128.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/129.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/130.png",
      ],
      metalType: "Altın",
      metalWeight: "3.34",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sade U Halka Küpe",
      slug: "sade-u-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/131.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/131.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/132.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/133.png",
      ],
      metalType: "Altın",
      metalWeight: "3.96",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Küt Beşgen Halka Küpe",
      slug: "kut-besgen-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/134.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/134.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/135.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/136.png",
      ],
      metalType: "Altın",
      metalWeight: "2.61",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kalp Halka Küpe",
      slug: "kalp-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/137.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/137.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/138.png",
      ],
      metalType: "Altın",
      metalWeight: "4.37",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "İki Renk Burgu Halka Küpe",
      slug: "iki-renk-burgu-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/139.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/139.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/140.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/141.png",
      ],
      metalType: "Altın",
      metalWeight: "2.67",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Yıldız Halka Küpe",
      slug: "yildiz-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/142.png?updatedAt=1754224304988",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/142.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/143.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/144.png",
      ],
      metalType: "Altın",
      metalWeight: "2.90",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Çizgili Halka Küpe",
      slug: "cizgili-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/145.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/145.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/146.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/147.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/148.png",
      ],
      metalType: "Altın",
      metalWeight: "2.58",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Boru Halka Küpe-Beyaz",
      slug: "boru-halka-kupe-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/149.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/149.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/150.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/151.png",
      ],
      metalType: "Altın",
      metalWeight: "4.50",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Üç Sıra Halka Küpe",
      slug: "uc-sira-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/152.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/152.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/153.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/154.png",
      ],
      metalType: "Altın",
      metalWeight: "3.59",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Tria Küpe",
      slug: "tasli-tria-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/155.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/155.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/156.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/157.png",
      ],
      metalType: "Altın",
      metalWeight: "2.15",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sarmal Halka Küpe",
      slug: "sarmal-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/158.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/158.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/159.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/160.png",
      ],
      metalType: "Altın",
      metalWeight: "2.34",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taşlı Kare Detaylı Halka Küpe",
      slug: "tasli-kare-detayli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/161.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/161.png",
      ],
      metalType: "Altın",
      metalWeight: "2.88",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kemik Dikdörtgen küpe",
      slug: "kemik-dikdortgen-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/162.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/162.png",
      ],
      metalType: "Altın",
      metalWeight: "2.22",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Çizgili Tasarım Halka Küpe",
      slug: "cizgili-tasarim-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/163.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/163.png",
      ],
      metalType: "Altın",
      metalWeight: "3.36",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Taş Bantlı Kare Küpe",
      slug: "tas-bantli-kare-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/164.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/164.png",
      ],
      metalType: "Altın",
      metalWeight: "2.90",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Damla Zikzak Halka Küpe",
      slug: "damla-zikzak-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/165.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/165.png",
      ],
      metalType: "Altın",
      metalWeight: "2.50",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Dorika Halka Küpe (Rose)",
      slug: "dorika-halka-kupe-rose",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/166.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/166.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/167.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/168.png",
      ],
      metalType: "Altın",
      metalWeight: "5.52",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Node Halka Küpe",
      slug: "node-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/169.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/169.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Sarmal Detaylı Halka Küpe",
      slug: "sarmal-detayli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/170.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/170.png",
      ],
      metalType: "Altın",
      metalWeight: "2.32",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Mavi Taşlı Halka Küpe",
      slug: "mavi-tasli-halka-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/171.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/171.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/172.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/173.png",
      ],
      metalType: "Altın",
      metalWeight: "2.49",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "mavi",
    },

    {
      name: "Üçgen Tasarım Küpe",
      slug: "ucgen-tasarim-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/174.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/174.png",
      ],
      metalType: "Altın",
      metalWeight: "3",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Kemik Tasarım Küpe",
      slug: "kemik-tasarim-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/175.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/175.png",
      ],
      metalType: "Altın",
      metalWeight: "2",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },

    {
      name: "Elmas Montür Küpe",
      slug: "elmas-montur-kupe",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/181.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/181.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/182.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/kupe/halka/183.png",
      ],
      metalType: "Altın",
      metalWeight: "2.40",
      carat: "14",
      categoryId: "98285983-0a55-4f42-9e1b-694d1a95f527",
      color: "Sarı",
    },
  ],
};

export default sampleData;
