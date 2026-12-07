// All stock, prices and specifications below are illustrative demo values.
// Photographs represent the named models; they are not confirmed Arish Cars stock.
// Keep source attribution in IMAGE_CREDITS.md when replacing or adding assets.
// BASE_URL supports both root hosting and GitHub Pages project subdirectories.
const asset = (path) => `${import.meta.env?.BASE_URL || '/'}${path.replace(/^\//, '')}`;

const sampleVehicles = [
  {
    "id": "toyota-camry",
    "stockId": "AC-D001",
    "brand": "Toyota",
    "model": "Camry",
    "year": 2020,
    "mileage": 58000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": 8900,
    "color": {
      "en": "Silver",
      "ar": "فضي"
    },
    "engine": "2.5 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/toyota-camry-1.webp",
        "alt": {
          "en": "Silver Toyota Camry, front three-quarter view — illustrative photograph",
          "ar": "تويوتا كامري فضية من الأمام بزاوية جانبية — صورة توضيحية"
        },
        "creditId": "camry-front",
        "position": "50% 50%"
      },
      {
        "src": "images/toyota-camry-2.webp",
        "alt": {
          "en": "Silver Toyota Camry photographed at night — illustrative photograph",
          "ar": "تويوتا كامري فضية ليلاً — صورة توضيحية"
        },
        "creditId": "camry-night",
        "position": "50% 60%"
      }
    ],
    "description": {
      "en": "A midsize sedan to explore for everyday driving and longer journeys. This sample listing uses representative Camry photography. Ask the team to confirm the actual vehicle, trim, mileage, specification and current price.",
      "ar": "سيارة سيدان متوسطة الحجم لاستكشاف خيارات القيادة اليومية والرحلات الطويلة. يستخدم هذا النموذج صوراً توضيحية لطراز كامري. تواصل مع الفريق لتأكيد السيارة الفعلية والفئة والمسافة المقطوعة والمواصفات والسعر الحالي."
    }
  },
  {
    "id": "hyundai-tucson",
    "stockId": "AC-D002",
    "brand": "Hyundai",
    "model": "Tucson",
    "year": 2024,
    "mileage": 38000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "suv",
    "price": 9800,
    "color": {
      "en": "Dark grey",
      "ar": "رمادي داكن"
    },
    "engine": "2.0 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/hyundai-tucson-2.webp",
        "alt": {
          "en": "Dark grey Hyundai Tucson, front three-quarter view — illustrative photograph",
          "ar": "هيونداي توسان رمادية داكنة من الأمام بزاوية جانبية — صورة توضيحية"
        },
        "creditId": "tucson-bridge",
        "position": "65% 58%"
      },
      {
        "src": "images/hyundai-tucson-1.webp",
        "alt": {
          "en": "Hyundai Tucson in an architectural setting — illustrative photograph",
          "ar": "هيونداي توسان أمام مبنى عصري — صورة توضيحية"
        },
        "creditId": "tucson-building",
        "position": "40% 68%"
      }
    ],
    "description": {
      "en": "Explore an SUV option for city journeys and time away. The photographs illustrate the Tucson model; they are not photographs of confirmed Arish Cars stock. Please confirm the available vehicle and its full specification with the team.",
      "ar": "استكشف خياراً من فئة الدفع الرباعي للمشاوير اليومية والرحلات. توضح الصور طراز توسان ولا تمثل سيارة مؤكدة ضمن مخزون أريش للسيارات. يرجى تأكيد السيارة المتاحة وجميع مواصفاتها مع الفريق."
    }
  },
  {
    "id": "mercedes-e-class",
    "stockId": "AC-D003",
    "brand": "Mercedes-Benz",
    "model": "E-Class",
    "year": 2022,
    "mileage": 29000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": null,
    "color": {
      "en": "Blue green",
      "ar": "أزرق مخضر"
    },
    "engine": "2.0 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/mercedes-e-class-1.webp",
        "alt": {
          "en": "Blue-green Mercedes-Benz E-Class in a mountain landscape — illustrative photograph",
          "ar": "مرسيدس بنز الفئة إي باللون الأزرق المخضر أمام منظر جبلي — صورة توضيحية"
        },
        "creditId": "e-class-landscape",
        "position": "50% 50%"
      },
      {
        "src": "images/mercedes-e-class-2.webp",
        "alt": {
          "en": "Mercedes-Benz E-Class, front view at sunset — illustrative photograph",
          "ar": "مرسيدس بنز الفئة إي من الأمام عند الغروب — صورة توضيحية"
        },
        "creditId": "e-class-front",
        "position": "50% 50%"
      }
    ],
    "description": {
      "en": "A Mercedes-Benz sedan shown as an example for your next vehicle enquiry. These images are representative model photographs. Contact Arish Cars for current availability, trim, equipment and a confirmed quotation.",
      "ar": "سيارة سيدان من مرسيدس بنز معروضة كنموذج لاستفسارك عن سيارتك القادمة. الصور توضيحية للطراز. تواصل مع أريش للسيارات لتأكيد التوفر والفئة والتجهيزات والحصول على عرض سعر."
    }
  },
  {
    "id": "bmw-3-series",
    "stockId": "AC-D004",
    "brand": "BMW",
    "model": "3 Series",
    "year": 2015,
    "mileage": 68000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": 8200,
    "color": {
      "en": "Black",
      "ar": "أسود"
    },
    "engine": "3.0 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/bmw-3-series-2.webp",
        "alt": {
          "en": "Black BMW 3 Series F30 among autumn trees — illustrative photograph",
          "ar": "بي إم دبليو الفئة الثالثة إف ٣٠ سوداء بين أشجار الخريف — صورة توضيحية"
        },
        "creditId": "bmw-3-landscape",
        "position": "50% 50%"
      },
      {
        "src": "images/bmw-3-series-1.webp",
        "alt": {
          "en": "BMW 3 Series F30, front and side view — illustrative photograph",
          "ar": "بي إم دبليو الفئة الثالثة إف ٣٠ من الأمام والجانب — صورة توضيحية"
        },
        "creditId": "bmw-3-portrait",
        "position": "50% 76%"
      }
    ],
    "description": {
      "en": "Explore a BMW 3 Series sedan in this illustrative collection. Photos show the F30 generation. The displayed year, mileage and price are sample values; ask the team about the actual cars and specifications currently available.",
      "ar": "استكشف سيارة سيدان من بي إم دبليو الفئة الثالثة ضمن هذه المجموعة التوضيحية. تعرض الصور جيل إف ٣٠. سنة الصنع والمسافة والسعر أمثلة للعرض؛ اسأل الفريق عن السيارات المتاحة حالياً ومواصفاتها الفعلية."
    }
  },
  {
    "id": "hyundai-elantra",
    "stockId": "AC-D005",
    "brand": "Hyundai",
    "model": "Elantra N",
    "year": 2024,
    "mileage": 18000,
    "transmission": "manual",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": 11900,
    "color": {
      "en": "Blue",
      "ar": "أزرق"
    },
    "engine": "2.0 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/hyundai-elantra-2.webp",
        "alt": {
          "en": "Blue Hyundai Elantra N, side view on the road — illustrative photograph",
          "ar": "هيونداي إلنترا إن زرقاء من الجانب على الطريق — صورة توضيحية"
        },
        "creditId": "elantra-driving",
        "position": "50% 62%"
      },
      {
        "src": "images/hyundai-elantra-1.webp",
        "alt": {
          "en": "Hyundai Elantra N front lighting in a studio — illustrative photograph",
          "ar": "واجهة هيونداي إلنترا إن وإضاءتها داخل استوديو — صورة توضيحية"
        },
        "creditId": "elantra-front",
        "position": "50% 65%"
      }
    ],
    "description": {
      "en": "A sport-focused Elantra N example with representative manufacturer photography. The manual transmission, year, mileage and price illustrate how a listing works. Confirm the exact vehicle, equipment and availability before making arrangements.",
      "ar": "نموذج رياضي من إلنترا إن بصور توضيحية من الشركة المصنعة. ناقل الحركة اليدوي وسنة الصنع والمسافة والسعر أمثلة لتوضيح طريقة عرض السيارات. يرجى تأكيد السيارة والتجهيزات والتوفر قبل الاتفاق على أي ترتيبات."
    }
  },
  {
    "id": "mercedes-cla",
    "stockId": "AC-D006",
    "brand": "Mercedes-Benz",
    "model": "CLA",
    "year": 2018,
    "mileage": 59000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": 9300,
    "color": {
      "en": "Black",
      "ar": "أسود"
    },
    "engine": "2.0 L",
    "seats": 5,
    "featured": true,
    "images": [
      {
        "src": "images/mercedes-cla-1.webp",
        "alt": {
          "en": "Black Mercedes-Benz CLA C117, front three-quarter view — illustrative photograph",
          "ar": "مرسيدس بنز سي إل إيه سي ١١٧ سوداء من الأمام بزاوية جانبية — صورة توضيحية"
        },
        "creditId": "cla-front",
        "position": "50% 50%"
      },
      {
        "src": "images/mercedes-cla-2.webp",
        "alt": {
          "en": "Black Mercedes-Benz CLA C117, exterior detail — illustrative photograph",
          "ar": "تفاصيل خارجية لمرسيدس بنز سي إل إيه سي ١١٧ سوداء — صورة توضيحية"
        },
        "creditId": "cla-side",
        "position": "50% 50%"
      }
    ],
    "description": {
      "en": "A compact Mercedes-Benz four-door model presented for browsing and enquiry. Photographs illustrate the CLA C117 generation. All listed details are sample data and should be confirmed with Arish Cars for an actual vehicle.",
      "ar": "طراز مدمج بأربعة أبواب من مرسيدس بنز معروض للتصفح والاستفسار. توضح الصور جيل سي إل إيه سي ١١٧. جميع التفاصيل بيانات توضيحية، ويجب تأكيدها مع أريش للسيارات عند الاستفسار عن سيارة فعلية."
    }
  },
  {
    "id": "toyota-corolla",
    "stockId": "AC-D007",
    "brand": "Toyota",
    "model": "Corolla",
    "year": 2015,
    "mileage": 112000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "sedan",
    "price": 4800,
    "color": {
      "en": "Silver",
      "ar": "فضي"
    },
    "engine": "1.6 L",
    "seats": 5,
    "featured": false,
    "images": [
      {
        "src": "images/toyota-corolla-2.webp",
        "alt": {
          "en": "Silver Toyota Corolla E170, front view — illustrative photograph",
          "ar": "تويوتا كورولا إي ١٧٠ فضية من الأمام — صورة توضيحية"
        },
        "creditId": "corolla-front",
        "position": "38% 50%"
      },
      {
        "src": "images/toyota-corolla-1.webp",
        "alt": {
          "en": "Toyota Corolla E170, rear three-quarter view — illustrative photograph",
          "ar": "تويوتا كورولا إي ١٧٠ من الخلف بزاوية جانبية — صورة توضيحية"
        },
        "creditId": "corolla-rear",
        "position": "50% 50%"
      }
    ],
    "description": {
      "en": "An everyday sedan example with representative photographs of the Corolla E170 generation. The photographs may show different vehicles of the same model generation. Ask the team to confirm the actual car, condition, features and pricing.",
      "ar": "نموذج سيدان للاستخدام اليومي بصور توضيحية لجيل كورولا إي ١٧٠. قد تعرض الصور سيارات مختلفة من الجيل نفسه. اسأل الفريق لتأكيد السيارة الفعلية وحالتها وتجهيزاتها وسعرها."
    }
  },
  {
    "id": "bmw-x5",
    "stockId": "AC-D008",
    "brand": "BMW",
    "model": "X5",
    "year": 2012,
    "mileage": 126000,
    "transmission": "automatic",
    "fuel": "petrol",
    "bodyType": "suv",
    "price": 7400,
    "color": {
      "en": "Black",
      "ar": "أسود"
    },
    "engine": "3.0 L",
    "seats": 5,
    "featured": false,
    "images": [
      {
        "src": "images/bmw-x5-1.webp",
        "alt": {
          "en": "Black BMW X5 E70, front three-quarter view — illustrative photograph",
          "ar": "بي إم دبليو إكس ٥ إي ٧٠ سوداء من الأمام بزاوية جانبية — صورة توضيحية"
        },
        "creditId": "bmw-x5-side",
        "position": "50% 50%"
      },
      {
        "src": "images/bmw-x5-2.webp",
        "alt": {
          "en": "Black BMW X5 E70, front view — illustrative photograph",
          "ar": "بي إم دبليو إكس ٥ إي ٧٠ سوداء من الأمام — صورة توضيحية"
        },
        "creditId": "bmw-x5-front",
        "position": "50% 50%"
      }
    ],
    "description": {
      "en": "A BMW X5 SUV example using representative E70-generation photography. Listing values are illustrative. Speak with the team about available vehicles, seating, engine specification and a current quotation.",
      "ar": "نموذج بي إم دبليو إكس ٥ من فئة الدفع الرباعي بصور توضيحية لجيل إي ٧٠. بيانات العرض أمثلة فقط. تحدث مع الفريق عن السيارات المتاحة وعدد المقاعد ومواصفات المحرك والسعر الحالي."
    }
  }
];

export const vehicles = sampleVehicles.map(vehicle => ({ ...vehicle, images: vehicle.images.map(image => ({ ...image, src: asset(image.src) })) }));

export const heroImage = {
  "src": "images/hero-car.webp",
  "alt": {
    "en": "Mercedes-Benz E-Class photographed against a mountain landscape at sunset — illustrative photograph",
    "ar": "مرسيدس بنز الفئة إي أمام منظر جبلي عند الغروب — صورة توضيحية"
  },
  "creditId": "e-class-landscape",
  "position": "50% 50%"
};
heroImage.src = asset(heroImage.src);

export const shippingImage = {
  "src": "images/shipping-port.webp",
  "alt": {
    "en": "Container ship at a port in Vancouver; illustrative shipping photograph, not an Arish Cars facility — illustrative photograph",
    "ar": "سفينة حاويات في ميناء فانكوفر؛ صورة توضيحية للشحن وليست منشأة تابعة لأريش للسيارات — صورة توضيحية"
  },
  "creditId": "shipping-port",
  "position": "50% 50%"
};
shippingImage.src = asset(shippingImage.src);

export const imageCredits = [
  {
    "id": "corolla-front",
    "title": "Toyota Corolla E170 — front view",
    "photographer": "Umar Farooq",
    "sourceUrl": "https://unsplash.com/photos/a-car-driving-down-a-street-next-to-a-forest-D0a58MgNeN0",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "toyota-corolla-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "تويوتا كورولا إي ١٧٠ — منظر أمامي"
  },
  {
    "id": "corolla-rear",
    "title": "Toyota Corolla E170 — rear view",
    "photographer": "Mohammad Fathollahi",
    "sourceUrl": "https://unsplash.com/photos/a-white-car-is-leaving-a-parking-garage-ebXSlDQ-Vtc",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "toyota-corolla-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "تويوتا كورولا إي ١٧٠ — منظر خلفي"
  },
  {
    "id": "camry-front",
    "title": "Toyota Camry — front three-quarter view",
    "photographer": "Kevin Bonilla",
    "sourceUrl": "https://unsplash.com/photos/silver-sedan-parked-on-road-during-daytime-YPfnvLc3bbQ",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "toyota-camry-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "تويوتا كامري — منظر أمامي بزاوية جانبية"
  },
  {
    "id": "camry-night",
    "title": "Toyota Camry — evening view",
    "photographer": "Kevin Bonilla",
    "sourceUrl": "https://unsplash.com/photos/a-car-parked-in-a-parking-lot-at-night-uKl1mdqs12Q",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "toyota-camry-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "تويوتا كامري — منظر ليلي"
  },
  {
    "id": "elantra-driving",
    "title": "Hyundai Elantra N — on the road",
    "photographer": "Hyundai Motor Group",
    "sourceUrl": "https://unsplash.com/photos/a-blue-car-driving-down-a-road-next-to-a-wall-2U3-eg34oHg",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "hyundai-elantra-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "هيونداي إلنترا إن — على الطريق"
  },
  {
    "id": "elantra-front",
    "title": "Hyundai Elantra N — studio front view",
    "photographer": "Hyundai Motor Group",
    "sourceUrl": "https://unsplash.com/photos/a-car-is-shown-in-the-dark-with-its-lights-on-VKp2zCaS0BE",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "hyundai-elantra-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "هيونداي إلنترا إن — منظر أمامي داخل استوديو"
  },
  {
    "id": "tucson-bridge",
    "title": "Hyundai Tucson — three-quarter view",
    "photographer": "Hyundai Motor Group",
    "sourceUrl": "https://unsplash.com/photos/a-grey-suv-parked-in-a-parking-lot-37-uFwiQLwY",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "hyundai-tucson-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "هيونداي توسان — منظر بزاوية جانبية"
  },
  {
    "id": "tucson-building",
    "title": "Hyundai Tucson — front view",
    "photographer": "Hyundai Motor Group",
    "sourceUrl": "https://unsplash.com/photos/a-black-suv-parked-in-front-of-a-building-s-kdT21swvA",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "hyundai-tucson-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "هيونداي توسان — منظر أمامي"
  },
  {
    "id": "cla-front",
    "title": "Mercedes-Benz CLA — front three-quarter view",
    "photographer": "Emanuel Turbuc",
    "sourceUrl": "https://unsplash.com/photos/a-black-mercedes-cla-parked-in-front-of-a-building-zHPqIoxgvU0",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "mercedes-cla-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "مرسيدس بنز سي إل إيه — منظر أمامي بزاوية جانبية"
  },
  {
    "id": "cla-side",
    "title": "Mercedes-Benz CLA — second exterior view",
    "photographer": "Emanuel Turbuc",
    "sourceUrl": "https://unsplash.com/photos/a-black-mercedes-cla-parked-on-the-side-of-the-road-FASWJVTtj_4",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "mercedes-cla-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "مرسيدس بنز سي إل إيه — منظر خارجي آخر"
  },
  {
    "id": "e-class-landscape",
    "title": "Mercedes-Benz E-Class — mountain landscape",
    "photographer": "Dextar Studio",
    "sourceUrl": "https://unsplash.com/photos/a-teal-sedan-parked-on-a-gravel-road-with-mountains-2iUChDnb-q4",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "mercedes-e-class-1.webp",
      "hero-car.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "مرسيدس بنز الفئة إي — منظر جبلي"
  },
  {
    "id": "e-class-front",
    "title": "Mercedes-Benz E-Class — front view at sunset",
    "photographer": "Dextar Studio",
    "sourceUrl": "https://unsplash.com/photos/dark-electric-car-parked-on-dirt-road-at-sunset-tR0-pRW6X_E",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "mercedes-e-class-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "مرسيدس بنز الفئة إي — منظر أمامي عند الغروب"
  },
  {
    "id": "bmw-3-landscape",
    "title": "BMW 3 Series F30 — three-quarter view",
    "photographer": "Yuvraj Singh",
    "sourceUrl": "https://unsplash.com/photos/black-bmw-vehicle-RjjEmr24h-M",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "bmw-3-series-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "بي إم دبليو الفئة الثالثة إف ٣٠ — منظر بزاوية جانبية"
  },
  {
    "id": "bmw-3-portrait",
    "title": "BMW 3 Series F30 — autumn exterior",
    "photographer": "Yuvraj Singh",
    "sourceUrl": "https://unsplash.com/photos/black-bmw-3-series-sedan-parked-beside-tree-fiEhVRWA5d0",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "bmw-3-series-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "بي إم دبليو الفئة الثالثة إف ٣٠ — صورة خارجية في الخريف"
  },
  {
    "id": "bmw-x5-side",
    "title": "BMW X5 E70 — three-quarter view",
    "photographer": "Daniel Gutko",
    "sourceUrl": "https://unsplash.com/photos/a-black-bmw-x5-parked-on-the-side-of-the-road-tShF65IfzHg",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "bmw-x5-1.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "بي إم دبليو إكس ٥ إي ٧٠ — منظر بزاوية جانبية"
  },
  {
    "id": "bmw-x5-front",
    "title": "BMW X5 E70 — front view",
    "photographer": "Daniel Gutko",
    "sourceUrl": "https://unsplash.com/photos/the-front-of-a-black-bmw-x5-parked-in-the-grass-gzE1lPQuQjM",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "bmw-x5-2.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "بي إم دبليو إكس ٥ إي ٧٠ — منظر أمامي"
  },
  {
    "id": "shipping-port",
    "title": "Container ship in Vancouver — illustrative shipping image",
    "photographer": "Daniel Miksha",
    "sourceUrl": "https://unsplash.com/photos/cargo-ship-loaded-with-colorful-containers-at-a-port-w8VfTO3TGs8",
    "license": "Unsplash License",
    "licenseUrl": "https://unsplash.com/license",
    "files": [
      "shipping-port.webp"
    ],
    "changes": "Resized and compressed to WebP; no compositional edits.",
    "titleAr": "سفينة حاويات في فانكوفر — صورة توضيحية للشحن"
  }
];
