const sampleData = {
  products: [
    {
      name: "Harfli Düz Yüzük",
      slug: "harfli-duz-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/31.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/31.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/30.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/29.png",
      ],
      metalType: "Altın",
      metalWeight: "2.10",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },

    {
      name: "Harfli Kemer Yüzük",
      slug: "harfli-kemer-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/28.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/28.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/27.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/26.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/25.png",
      ],
      metalType: "Altın",
      metalWeight: "3.62",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },

    {
      name: "Siyah Mineli Harfli Yüzük",
      slug: "siyah-mineli-harfli-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/21.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/21.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/22.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/23.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/24.png",
      ],
      metalType: "Altın",
      metalWeight: "1.82",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Siyah",
    },

    {
      name: "Taşlı Harf Yüzük",
      slug: "tasli-harf-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/18.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/18.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/19.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/20.png",
      ],
      metalType: "Altın",
      metalWeight: "1.56",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },

    {
      name: "Harfli Gurmet Yüzük",
      slug: "harfli-gurmet-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/17.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/17.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/16.png",
      ],
      metalType: "Altın",
      metalWeight: "3.12",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },

    {
      name: "Noktalı Harf Yüzük",
      slug: "noktali-harf-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/9.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/9.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/10.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/11.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/12.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/13.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/14.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/15.png",
      ],
      metalType: "Altın",
      metalWeight: "1.54",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },

    {
      name: "Petek Desen Harf Yüzük",
      slug: "petek-desen-harf-yuzuk",
      price: 1,
      brand: "Liora",
      description:
        "Zarafeti detaylarda gizledik. Her çizgisi özenle işlenmiş bu özel tasarım, sadece bir takı değil; sizinle birlikte anlam kazanan bir yolculuk. Işıltısıyla göz kamaştıran bu parça, zarif dokunuşuyla her anınıza değer katmak için üretildi. Zümrüt yeşilinin huzur veren tonlarıyla buluşan bu tasarım, zarafetin, estetiğin ve duygunun bir araya geldiği nadir bir bütünlük sunuyor. Her detayı bir anlam taşıyor; çünkü biz, sadece takı değil, hikâye tasarlıyoruz. Ve bu hikâyenin en güzel kısmı, sizinle başlıyor.",
      stock: 20,
      banner: "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/8.png",
      images: [
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/7.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/6.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/5.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/4.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/3.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/2.png",
        "https://liorabucket.s3.eu-central-1.amazonaws.com/yuzuk/harfli/1.png",
      ],
      metalType: "Altın",
      metalWeight: "5.30",
      carat: "14",
      categoryId: "f914c980-4741-4f60-bd42-9356bed2b2fb",
      color: "Sarı",
    },
  ],
};

export default sampleData;
