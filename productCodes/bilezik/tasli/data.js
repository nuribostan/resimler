const sampleData = {
  products: [
    {
      name: "Pembe Taşlı Alya Bilezik",
      slug: "pembe-tasli-alya-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/1.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/1.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/3.png",
      ],
      metalType: "Altın",
      metalWeight: "11.60",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Rice Bilezik",
      slug: "rice-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/4.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/4.png",
      ],
      metalType: "Altın",
      metalWeight: "11.90",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Kemik Bilezik",
      slug: "tasli-kemik-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/5.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/7.png",
      ],
      metalType: "Altın",
      metalWeight: "14.62",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Aralıklı Piramit Bilezik",
      slug: "aralikli-piramit-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/8.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/8.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/10.png",
      ],
      metalType: "Altın",
      metalWeight: "10.90",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Toplu Pıtırcık Bilezik",
      slug: "toplu-pitircik-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/11.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/13.png",
      ],
      metalType: "Altın",
      metalWeight: "15.15",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Toplu Burgu Bilezik",
      slug: "tasli-toplu-burgu-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/14.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/15.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/16.png",
      ],
      metalType: "Altın",
      metalWeight: "6.17",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Hareketli Yonca Top Top Bilezik",
      slug: "hareketli-yonca-top-top-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/17.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/17.png",
      ],
      metalType: "Altın",
      metalWeight: "8.59",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Mini Kemik Bilezik Sarı",
      slug: "tasli-mini-kemik-bilezik-sari",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/25.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/26.png",
      ],
      metalType: "Altın",
      metalWeight: "7.93",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Mini Kemik Bilezik Rose",
      slug: "tasli-mini-kemik-bilezik-rose",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/20.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/20.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/24.png",
      ],
      metalType: "Altın",
      metalWeight: "8.27",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Rose",
    },

    {
      name: "Taşlı Mini Kemik Bilezik Beyaz",
      slug: "tasli-mini-kemik-bilezik-beyaz",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/19.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/22.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "8.02",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Beyaz",
    },

    {
      name: "İtalyan Çizgili Bombe Bilezik",
      slug: "italyan-cizgili-bombe-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/27.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/29.png",
      ],
      metalType: "Altın",
      metalWeight: "13.93",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Renkli Taşlı Lego Bilezik Kırmızı",
      slug: "renkli-tasli-lego-bilezik-kirmizi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/30.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/31.png",
      ],
      metalType: "Altın",
      metalWeight: "8.72",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Kırmızı",
    },

    {
      name: "Renkli Taşlı Lego Bilezik Yeşil",
      slug: "renkli-tasli-lego-bilezik-yesil",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/32.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/32.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/33.png",
      ],
      metalType: "Altın",
      metalWeight: "11.44",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Yeşil",
    },

    {
      name: "Renkli Taşlı Lego Bilezik Mavi",
      slug: "renkli-tasli-lego-bilezik-mavi",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/34.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/34.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/35.png",
      ],
      metalType: "Altın",
      metalWeight: "9",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Mavi",
    },

    {
      name: "Altıgen Bilezik",
      slug: "altigen-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/40.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/40.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/41.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/42.png",
      ],
      metalType: "Altın",
      metalWeight: "7.63",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Top Top Bilezik",
      slug: "tasli-top-top-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/43.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/43.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/44.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/45.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/46.png",
      ],
      metalType: "Altın",
      metalWeight: "8.59",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Petek Dizilim Bilezik",
      slug: "petek-dizilim-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/47.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/47.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/48.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/49.png",
      ],
      metalType: "Altın",
      metalWeight: "4.60",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Kardelen Bilezik-M",
      slug: "kardelen-bilezik-m",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/50.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/50.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/51.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/51.png",
      ],
      metalType: "Altın",
      metalWeight: "4",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Kanat Bilezik",
      slug: "tasli-kanat-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/53.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/53.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/54.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/55.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/56.png",
      ],
      metalType: "Altın",
      metalWeight: "7",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Kurdela Bilezik",
      slug: "kurdela-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/57.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/57.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/58.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/59.png",
      ],
      metalType: "Altın",
      metalWeight: "3.61",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Aralıklı Taşlı Esnek Bilezik",
      slug: "aralikli-tasli-esnek-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/60.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/60.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/61.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/62.png",
      ],
      metalType: "Altın",
      metalWeight: "3.38",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Artemis Bilezik",
      slug: "artemis-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/63.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/63.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/64.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/65.png",
      ],
      metalType: "Altın",
      metalWeight: "5.20",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Çiçek Bilezik",
      slug: "cicek-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/66.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/66.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/67.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/68.png",
      ],
      metalType: "Altın",
      metalWeight: "3.58",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Turuncu Taşlı Çiçek Bilezik",
      slug: "turuncu-tasli-cicek-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/69.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/69.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/70.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/71.png",
      ],
      metalType: "Altın",
      metalWeight: "3.22",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Turuncu",
    },

    {
      name: "Taş Detaylı Yılan Bilezik",
      slug: "tas-detayli-yilan-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/72.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/72.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/73.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/74.png",
      ],
      metalType: "Altın",
      metalWeight: "16.22",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Çift Çivi Bilezik",
      slug: "cift-civi-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/79.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/79.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/80.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/81.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "13.99",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Beyaz",
    },

    {
      name: "Aralıklı Taşlı Esnek Bilezik",
      slug: "aralikli-tasli-esnek-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/82.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/82.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/83.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/84.png",
      ],
      metalType: "Beyaz Altın",
      metalWeight: "7.96",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Beyaz",
    },

    {
      name: "Baget Taşlı Bilezik",
      slug: "baget-tasli-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/85.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/85.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/86.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/87.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/88.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/89.png",
      ],
      metalType: "Altın",
      metalWeight: "6.30",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taş Şeritli Baget Bilezik",
      slug: "tas-seritli-baget-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/90.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/90.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/91.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/92.png",
      ],
      metalType: "Altın",
      metalWeight: "6.96",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taş Şeritli Kare Bilezik",
      slug: "tas-seritli-kare-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/93.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/93.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/94.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/95.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/96.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/97.png",
      ],
      metalType: "Altın",
      metalWeight: "13.07",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Pentagon Bilezik",
      slug: "pentagon-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/98.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/98.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/99.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/100.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/101.png",
      ],
      metalType: "Altın",
      metalWeight: "3.29",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Yılan Bilezik",
      slug: "tasli-yilan-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/102.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/102.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/103.png",
      ],
      metalType: "Altın",
      metalWeight: "21.01",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Elmas Montür Bilezik",
      slug: "elmas-montur-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/104.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/104.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/105.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/106.png",
      ],
      metalType: "Altın",
      metalWeight: "8",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Etnik Bilezik",
      slug: "etnik-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/107.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/107.png",
      ],
      metalType: "Altın",
      metalWeight: "26.19",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Taşlı Çit Bilezik",
      slug: "tasli-cit-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/108.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/108.png",
      ],
      metalType: "Altın",
      metalWeight: "8.30",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Alin Bilezik-Lacivert",
      slug: "alin-bilezik-lacivert",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/109.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/109.png",
      ],
      metalType: "Altın",
      metalWeight: "6.01",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Lacivert",
    },

    {
      name: "Kalp Prizma Bilezik",
      slug: "kalp-prizma-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/110.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/110.png",
      ],
      metalType: "Altın",
      metalWeight: "9.80",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },

    {
      name: "Motifli Bilezik",
      slug: "motifli-bilezik",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner:
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/111.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/bilezik/tasli/111.png",
      ],
      metalType: "Altın",
      metalWeight: "8.05",
      carat: "14",
      categoryId: "9523d6f7-2a77-4861-af57-7b728a887f19",
      color: "Sarı",
    },
  ],
};

export default sampleData;
