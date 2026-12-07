// Auto-extracted curriculum data (Tiếng Anh Global Success Lớp 1-5: 92 Units + 69 Ngữ pháp)
// Includes British English IPA phonetic transcription and Vietnamese meanings.

export type EnglishGrade = 1 | 2 | 3 | 4 | 5;
export type EnglishCategory = 'unit' | 'grammar';

export interface EnglishItem {
  text: string;
  ipa: string;
  meaning: string;
}

export interface EnglishLesson {
  id: string;
  grade: EnglishGrade;
  category: EnglishCategory;
  no: number;
  /** Display title e.g. "Unit 1: In the school playground" or "This is a ..." */
  title: string;
  /** Short title without Unit prefix */
  shortTitle: string;
  titleVi: string;
  titleIpa: string;
  words?: EnglishItem[];
  sentences?: EnglishItem[];
  rules?: string[];
  concept?: string[];
  examples?: EnglishItem[];
}

export const ENGLISH_CATEGORY_LABELS: Record<EnglishCategory, string> = {
  unit: 'Unit (Từ vựng & Câu)',
  grammar: 'Ngữ pháp',
};

export const ENGLISH_LESSONS: EnglishLesson[] = [
  {
    "id": "en-1-unit-1",
    "grade": 1,
    "category": "unit",
    "no": 1,
    "title": "Unit 1: In the school playground",
    "shortTitle": "In the school playground",
    "titleVi": "Ở sân trường",
    "titleIpa": "/ˈjuːnɪt wʌn ɪn ðə skuːl ˈpleɪɡraʊnd/",
    "words": [
      {
        "text": "ball",
        "ipa": "/bɔːl/",
        "meaning": "quả bóng"
      },
      {
        "text": "bike",
        "ipa": "/baɪk/",
        "meaning": "xe đạp"
      },
      {
        "text": "book",
        "ipa": "/bʊk/",
        "meaning": "quyển sách"
      },
      {
        "text": "bag",
        "ipa": "/bæɡ/",
        "meaning": "cái túi"
      }
    ],
    "sentences": [
      {
        "text": "Hello. I'm Bill.",
        "ipa": "/həˈləʊ. aɪm bɪl/",
        "meaning": "Xin chào. Mình là Bill."
      },
      {
        "text": "Goodbye.",
        "ipa": "/ˌɡʊdˈbaɪ/",
        "meaning": "Tạm biệt."
      },
      {
        "text": "Hi, Mai.",
        "ipa": "/haɪ, maɪ/",
        "meaning": "Chào Mai."
      },
      {
        "text": "I have a ball.",
        "ipa": "/aɪ hæv ə bɔːl/",
        "meaning": "Mình có một quả bóng."
      }
    ]
  },
  {
    "id": "en-1-unit-2",
    "grade": 1,
    "category": "unit",
    "no": 2,
    "title": "Unit 2: In the dining room",
    "shortTitle": "In the dining room",
    "titleVi": "Ở phòng ăn",
    "titleIpa": "/ˈjuːnɪt tuː ɪn ðə ˈdaɪnɪŋ ruːm/",
    "words": [
      {
        "text": "cake",
        "ipa": "/keɪk/",
        "meaning": "bánh ngọt"
      },
      {
        "text": "car",
        "ipa": "/kɑː(r)/",
        "meaning": "ô tô"
      },
      {
        "text": "cat",
        "ipa": "/kæt/",
        "meaning": "con mèo"
      },
      {
        "text": "cup",
        "ipa": "/kʌp/",
        "meaning": "cái cốc"
      }
    ],
    "sentences": [
      {
        "text": "I have a cake.",
        "ipa": "/aɪ hæv ə keɪk/",
        "meaning": "Mình có một cái bánh."
      },
      {
        "text": "I have a cup.",
        "ipa": "/aɪ hæv ə kʌp/",
        "meaning": "Mình có một cái cốc."
      },
      {
        "text": "This is a cat.",
        "ipa": "/ðɪs ɪz ə kæt/",
        "meaning": "Đây là con mèo."
      }
    ]
  },
  {
    "id": "en-1-unit-3",
    "grade": 1,
    "category": "unit",
    "no": 3,
    "title": "Unit 3: At the street market",
    "shortTitle": "At the street market",
    "titleVi": "Ở chợ",
    "titleIpa": "/ˈjuːnɪt θriː ət ðə striːt ˈmɑːkɪt/",
    "words": [
      {
        "text": "apple",
        "ipa": "/ˈæpl/",
        "meaning": "quả táo"
      },
      {
        "text": "bag",
        "ipa": "/bæɡ/",
        "meaning": "cái túi"
      },
      {
        "text": "hat",
        "ipa": "/hæt/",
        "meaning": "cái mũ"
      },
      {
        "text": "cat",
        "ipa": "/kæt/",
        "meaning": "con mèo"
      }
    ],
    "sentences": [
      {
        "text": "I have an apple.",
        "ipa": "/aɪ hæv ən ˈæpl/",
        "meaning": "Mình có một quả táo."
      },
      {
        "text": "I have a hat.",
        "ipa": "/aɪ hæv ə hæt/",
        "meaning": "Mình có một cái mũ."
      },
      {
        "text": "This is a bag.",
        "ipa": "/ðɪs ɪz ə bæɡ/",
        "meaning": "Đây là cái túi."
      }
    ]
  },
  {
    "id": "en-1-unit-4",
    "grade": 1,
    "category": "unit",
    "no": 4,
    "title": "Unit 4: In the bedroom",
    "shortTitle": "In the bedroom",
    "titleVi": "Ở phòng ngủ",
    "titleIpa": "/ˈjuːnɪt fɔː ɪn ðə ˈbedruːm/",
    "words": [
      {
        "text": "desk",
        "ipa": "/desk/",
        "meaning": "bàn học"
      },
      {
        "text": "dog",
        "ipa": "/dɒɡ/",
        "meaning": "con chó"
      },
      {
        "text": "door",
        "ipa": "/dɔː(r)/",
        "meaning": "cửa ra vào"
      },
      {
        "text": "doll",
        "ipa": "/dɒl/",
        "meaning": "búp bê"
      }
    ],
    "sentences": [
      {
        "text": "This is a desk.",
        "ipa": "/ðɪs ɪz ə desk/",
        "meaning": "Đây là cái bàn học."
      },
      {
        "text": "This is a doll.",
        "ipa": "/ðɪs ɪz ə dɒl/",
        "meaning": "Đây là con búp bê."
      },
      {
        "text": "I have a dog.",
        "ipa": "/aɪ hæv ə dɒɡ/",
        "meaning": "Mình có một con chó."
      }
    ]
  },
  {
    "id": "en-1-unit-5",
    "grade": 1,
    "category": "unit",
    "no": 5,
    "title": "Unit 5: At the fish and chip shop",
    "shortTitle": "At the fish and chip shop",
    "titleVi": "Ở cửa hàng cá và khoai tây chiên",
    "titleIpa": "/ˈjuːnɪt faɪv ət ðə fɪʃ ənd tʃɪp ʃɒp/",
    "words": [
      {
        "text": "chips",
        "ipa": "/tʃɪps/",
        "meaning": "khoai tây chiên"
      },
      {
        "text": "fish",
        "ipa": "/fɪʃ/",
        "meaning": "con cá"
      },
      {
        "text": "milk",
        "ipa": "/mɪlk/",
        "meaning": "sữa"
      }
    ],
    "sentences": [
      {
        "text": "I like fish.",
        "ipa": "/aɪ laɪk fɪʃ/",
        "meaning": "Mình thích cá."
      },
      {
        "text": "I like chips.",
        "ipa": "/aɪ laɪk tʃɪps/",
        "meaning": "Mình thích khoai tây chiên."
      },
      {
        "text": "I like milk.",
        "ipa": "/aɪ laɪk mɪlk/",
        "meaning": "Mình thích sữa."
      }
    ]
  },
  {
    "id": "en-1-unit-6",
    "grade": 1,
    "category": "unit",
    "no": 6,
    "title": "Unit 6: In the classroom",
    "shortTitle": "In the classroom",
    "titleVi": "Trong lớp học",
    "titleIpa": "/ˈjuːnɪt sɪks ɪn ðə ˈklɑːsruːm/",
    "words": [
      {
        "text": "pen",
        "ipa": "/pen/",
        "meaning": "cái bút"
      },
      {
        "text": "red",
        "ipa": "/red/",
        "meaning": "màu đỏ"
      },
      {
        "text": "bed",
        "ipa": "/bed/",
        "meaning": "cái giường"
      },
      {
        "text": "desk",
        "ipa": "/desk/",
        "meaning": "bàn học"
      }
    ],
    "sentences": [
      {
        "text": "Here's a pen.",
        "ipa": "/hɪəz ə pen/",
        "meaning": "Đây là cái bút."
      },
      {
        "text": "Here's a red pen.",
        "ipa": "/hɪəz ə red pen/",
        "meaning": "Đây là cái bút màu đỏ."
      },
      {
        "text": "This is a desk.",
        "ipa": "/ðɪs ɪz ə desk/",
        "meaning": "Đây là cái bàn học."
      }
    ]
  },
  {
    "id": "en-1-unit-7",
    "grade": 1,
    "category": "unit",
    "no": 7,
    "title": "Unit 7: In the garden",
    "shortTitle": "In the garden",
    "titleVi": "Trong vườn",
    "titleIpa": "/ˈjuːnɪt ˈsevn ɪn ðə ˈɡɑːdn/",
    "words": [
      {
        "text": "garden",
        "ipa": "/ˈɡɑːdn/",
        "meaning": "khu vườn"
      },
      {
        "text": "girl",
        "ipa": "/ɡɜːl/",
        "meaning": "bé gái"
      },
      {
        "text": "goat",
        "ipa": "/ɡəʊt/",
        "meaning": "con dê"
      },
      {
        "text": "gate",
        "ipa": "/ɡeɪt/",
        "meaning": "cái cổng"
      }
    ],
    "sentences": [
      {
        "text": "I see a goat.",
        "ipa": "/aɪ siː ə ɡəʊt/",
        "meaning": "Mình nhìn thấy một con dê."
      },
      {
        "text": "I see a girl.",
        "ipa": "/aɪ siː ə ɡɜːl/",
        "meaning": "Mình nhìn thấy một bạn gái."
      },
      {
        "text": "This is a garden.",
        "ipa": "/ðɪs ɪz ə ˈɡɑːdn/",
        "meaning": "Đây là khu vườn."
      }
    ]
  },
  {
    "id": "en-1-unit-8",
    "grade": 1,
    "category": "unit",
    "no": 8,
    "title": "Unit 8: In the park",
    "shortTitle": "In the park",
    "titleVi": "Trong công viên",
    "titleIpa": "/ˈjuːnɪt eɪt ɪn ðə pɑːk/",
    "words": [
      {
        "text": "hair",
        "ipa": "/heə(r)/",
        "meaning": "tóc"
      },
      {
        "text": "hand",
        "ipa": "/hænd/",
        "meaning": "bàn tay"
      },
      {
        "text": "horse",
        "ipa": "/hɔːs/",
        "meaning": "con ngựa"
      },
      {
        "text": "hat",
        "ipa": "/hæt/",
        "meaning": "cái mũ"
      }
    ],
    "sentences": [
      {
        "text": "This is my hand.",
        "ipa": "/ðɪs ɪz maɪ hænd/",
        "meaning": "Đây là bàn tay của mình."
      },
      {
        "text": "This is my hair.",
        "ipa": "/ðɪs ɪz maɪ heə/",
        "meaning": "Đây là tóc của mình."
      },
      {
        "text": "I see a horse.",
        "ipa": "/aɪ siː ə hɔːs/",
        "meaning": "Mình nhìn thấy một con ngựa."
      }
    ]
  },
  {
    "id": "en-1-unit-9",
    "grade": 1,
    "category": "unit",
    "no": 9,
    "title": "Unit 9: In the shop",
    "shortTitle": "In the shop",
    "titleVi": "Trong cửa hàng",
    "titleIpa": "/ˈjuːnɪt naɪn ɪn ðə ʃɒp/",
    "words": [
      {
        "text": "box",
        "ipa": "/bɒks/",
        "meaning": "cái hộp"
      },
      {
        "text": "mop",
        "ipa": "/mɒp/",
        "meaning": "cây lau nhà"
      },
      {
        "text": "pot",
        "ipa": "/pɒt/",
        "meaning": "cái nồi"
      },
      {
        "text": "dog",
        "ipa": "/dɒɡ/",
        "meaning": "con chó"
      }
    ],
    "sentences": [
      {
        "text": "This is a box.",
        "ipa": "/ðɪs ɪz ə bɒks/",
        "meaning": "Đây là cái hộp."
      },
      {
        "text": "This is a pot.",
        "ipa": "/ðɪs ɪz ə pɒt/",
        "meaning": "Đây là cái nồi."
      },
      {
        "text": "I have a mop.",
        "ipa": "/aɪ hæv ə mɒp/",
        "meaning": "Mình có một cây lau nhà."
      }
    ]
  },
  {
    "id": "en-1-unit-10",
    "grade": 1,
    "category": "unit",
    "no": 10,
    "title": "Unit 10: At the zoo",
    "shortTitle": "At the zoo",
    "titleVi": "Ở sở thú",
    "titleIpa": "/ˈjuːnɪt ten ət ðə zuː/",
    "words": [
      {
        "text": "monkey",
        "ipa": "/ˈmʌŋki/",
        "meaning": "con khỉ"
      },
      {
        "text": "mango",
        "ipa": "/ˈmæŋɡəʊ/",
        "meaning": "quả xoài"
      },
      {
        "text": "mouse",
        "ipa": "/maʊs/",
        "meaning": "con chuột"
      },
      {
        "text": "mother",
        "ipa": "/ˈmʌðə(r)/",
        "meaning": "mẹ"
      }
    ],
    "sentences": [
      {
        "text": "I see a monkey.",
        "ipa": "/aɪ siː ə ˈmʌŋki/",
        "meaning": "Mình nhìn thấy một con khỉ."
      },
      {
        "text": "I see a mouse.",
        "ipa": "/aɪ siː ə maʊs/",
        "meaning": "Mình nhìn thấy một con chuột."
      },
      {
        "text": "This is my mother.",
        "ipa": "/ðɪs ɪz maɪ ˈmʌðə/",
        "meaning": "Đây là mẹ của mình."
      }
    ]
  },
  {
    "id": "en-1-unit-11",
    "grade": 1,
    "category": "unit",
    "no": 11,
    "title": "Unit 11: At the bus stop",
    "shortTitle": "At the bus stop",
    "titleVi": "Ở bến xe buýt",
    "titleIpa": "/ˈjuːnɪt ɪˈlevn ət ðə bʌs stɒp/",
    "words": [
      {
        "text": "bus",
        "ipa": "/bʌs/",
        "meaning": "xe buýt"
      },
      {
        "text": "run",
        "ipa": "/rʌn/",
        "meaning": "chạy"
      },
      {
        "text": "sun",
        "ipa": "/sʌn/",
        "meaning": "mặt trời"
      },
      {
        "text": "cup",
        "ipa": "/kʌp/",
        "meaning": "cái cốc"
      }
    ],
    "sentences": [
      {
        "text": "I see a bus.",
        "ipa": "/aɪ siː ə bʌs/",
        "meaning": "Mình nhìn thấy xe buýt."
      },
      {
        "text": "I see the sun.",
        "ipa": "/aɪ siː ðə sʌn/",
        "meaning": "Mình nhìn thấy mặt trời."
      },
      {
        "text": "I can run.",
        "ipa": "/aɪ kæn rʌn/",
        "meaning": "Mình có thể chạy."
      }
    ]
  },
  {
    "id": "en-1-unit-12",
    "grade": 1,
    "category": "unit",
    "no": 12,
    "title": "Unit 12: At the lake",
    "shortTitle": "At the lake",
    "titleVi": "Ở bên hồ",
    "titleIpa": "/ˈjuːnɪt twelv ət ðə leɪk/",
    "words": [
      {
        "text": "lake",
        "ipa": "/leɪk/",
        "meaning": "hồ nước"
      },
      {
        "text": "leaf",
        "ipa": "/liːf/",
        "meaning": "chiếc lá"
      },
      {
        "text": "lemon",
        "ipa": "/ˈlemən/",
        "meaning": "quả chanh"
      },
      {
        "text": "lion",
        "ipa": "/ˈlaɪən/",
        "meaning": "sư tử"
      }
    ],
    "sentences": [
      {
        "text": "I have a lemon.",
        "ipa": "/aɪ hæv ə ˈlemən/",
        "meaning": "Mình có một quả chanh."
      },
      {
        "text": "I see a lion.",
        "ipa": "/aɪ siː ə ˈlaɪən/",
        "meaning": "Mình nhìn thấy một con sư tử."
      },
      {
        "text": "This is a leaf.",
        "ipa": "/ðɪs ɪz ə liːf/",
        "meaning": "Đây là chiếc lá."
      }
    ]
  },
  {
    "id": "en-1-unit-13",
    "grade": 1,
    "category": "unit",
    "no": 13,
    "title": "Unit 13: In the school canteen",
    "shortTitle": "In the school canteen",
    "titleVi": "Ở căng tin trường",
    "titleIpa": "/ˈjuːnɪt ˌθɜːˈtiːn ɪn ðə skuːl kænˈtiːn/",
    "words": [
      {
        "text": "noodles",
        "ipa": "/ˈnuːdlz/",
        "meaning": "mì"
      },
      {
        "text": "nuts",
        "ipa": "/nʌts/",
        "meaning": "các loại hạt"
      },
      {
        "text": "nose",
        "ipa": "/nəʊz/",
        "meaning": "cái mũi"
      },
      {
        "text": "nine",
        "ipa": "/naɪn/",
        "meaning": "số chín"
      }
    ],
    "sentences": [
      {
        "text": "I like noodles.",
        "ipa": "/aɪ laɪk ˈnuːdlz/",
        "meaning": "Mình thích ăn mì."
      },
      {
        "text": "I like nuts.",
        "ipa": "/aɪ laɪk nʌts/",
        "meaning": "Mình thích các loại hạt."
      },
      {
        "text": "This is my nose.",
        "ipa": "/ðɪs ɪz maɪ nəʊz/",
        "meaning": "Đây là cái mũi của mình."
      }
    ]
  },
  {
    "id": "en-1-unit-14",
    "grade": 1,
    "category": "unit",
    "no": 14,
    "title": "Unit 14: In the toy shop",
    "shortTitle": "In the toy shop",
    "titleVi": "Ở cửa hàng đồ chơi",
    "titleIpa": "/ˈjuːnɪt ˌfɔːˈtiːn ɪn ðə tɔɪ ʃɒp/",
    "words": [
      {
        "text": "teddy bear",
        "ipa": "/ˈtedi beə(r)/",
        "meaning": "gấu bông"
      },
      {
        "text": "top",
        "ipa": "/tɒp/",
        "meaning": "con quay"
      },
      {
        "text": "turtle",
        "ipa": "/ˈtɜːtl/",
        "meaning": "con rùa"
      },
      {
        "text": "tiger",
        "ipa": "/ˈtaɪɡə(r)/",
        "meaning": "con hổ"
      }
    ],
    "sentences": [
      {
        "text": "I like the teddy bear.",
        "ipa": "/aɪ laɪk ðə ˈtedi beə/",
        "meaning": "Mình thích con gấu bông."
      },
      {
        "text": "I like the tiger.",
        "ipa": "/aɪ laɪk ðə ˈtaɪɡə/",
        "meaning": "Mình thích con hổ."
      },
      {
        "text": "This is a turtle.",
        "ipa": "/ðɪs ɪz ə ˈtɜːtl/",
        "meaning": "Đây là con rùa."
      }
    ]
  },
  {
    "id": "en-1-unit-15",
    "grade": 1,
    "category": "unit",
    "no": 15,
    "title": "Unit 15: At the football match",
    "shortTitle": "At the football match",
    "titleVi": "Ở trận bóng đá",
    "titleIpa": "/ˈjuːnɪt ˌfɪfˈtiːn ət ðə ˈfʊtbɔːl mætʃ/",
    "words": [
      {
        "text": "face",
        "ipa": "/feɪs/",
        "meaning": "khuôn mặt"
      },
      {
        "text": "father",
        "ipa": "/ˈfɑːðə(r)/",
        "meaning": "bố"
      },
      {
        "text": "football",
        "ipa": "/ˈfʊtbɔːl/",
        "meaning": "bóng đá"
      },
      {
        "text": "fish",
        "ipa": "/fɪʃ/",
        "meaning": "con cá"
      }
    ],
    "sentences": [
      {
        "text": "This is my father.",
        "ipa": "/ðɪs ɪz maɪ ˈfɑːðə/",
        "meaning": "Đây là bố của mình."
      },
      {
        "text": "I like football.",
        "ipa": "/aɪ laɪk ˈfʊtbɔːl/",
        "meaning": "Mình thích bóng đá."
      },
      {
        "text": "This is my face.",
        "ipa": "/ðɪs ɪz maɪ feɪs/",
        "meaning": "Đây là khuôn mặt của mình."
      }
    ]
  },
  {
    "id": "en-1-unit-16",
    "grade": 1,
    "category": "unit",
    "no": 16,
    "title": "Unit 16: At home",
    "shortTitle": "At home",
    "titleVi": "Ở nhà",
    "titleIpa": "/ˈjuːnɪt ˌsɪksˈtiːn ət həʊm/",
    "words": [
      {
        "text": "window",
        "ipa": "/ˈwɪndəʊ/",
        "meaning": "cửa sổ"
      },
      {
        "text": "water",
        "ipa": "/ˈwɔːtə(r)/",
        "meaning": "nước"
      },
      {
        "text": "watch",
        "ipa": "/wɒtʃ/",
        "meaning": "đồng hồ đeo tay"
      },
      {
        "text": "wall",
        "ipa": "/wɔːl/",
        "meaning": "bức tường"
      }
    ],
    "sentences": [
      {
        "text": "Look at the window.",
        "ipa": "/lʊk ət ðə ˈwɪndəʊ/",
        "meaning": "Nhìn cửa sổ kìa."
      },
      {
        "text": "Look at the watch.",
        "ipa": "/lʊk ət ðə wɒtʃ/",
        "meaning": "Nhìn cái đồng hồ kìa."
      },
      {
        "text": "I like water.",
        "ipa": "/aɪ laɪk ˈwɔːtə/",
        "meaning": "Mình thích uống nước."
      }
    ]
  },
  {
    "id": "en-1-grammar-1",
    "grade": 1,
    "category": "grammar",
    "no": 1,
    "title": "This is a ...",
    "shortTitle": "This is a ...",
    "titleVi": "Đây là một ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "This is a + đồ vật / con vật.",
      "Dùng để giới thiệu một thứ ở gần mình."
    ],
    "concept": [
      "Dùng \"This is a ...\" khi muốn giới thiệu hoặc chỉ cho bạn xem một đồ vật, con vật đang ở gần mình."
    ],
    "examples": [
      {
        "text": "This is a ball.",
        "ipa": "/ðɪs ɪz ə bɔːl/",
        "meaning": "Đây là quả bóng."
      },
      {
        "text": "This is a cat.",
        "ipa": "/ðɪs ɪz ə kæt/",
        "meaning": "Đây là con mèo."
      },
      {
        "text": "This is a book.",
        "ipa": "/ðɪs ɪz ə bʊk/",
        "meaning": "Đây là quyển sách."
      }
    ]
  },
  {
    "id": "en-1-grammar-2",
    "grade": 1,
    "category": "grammar",
    "no": 2,
    "title": "a / an",
    "shortTitle": "a / an",
    "titleVi": "Mạo từ a / an",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "a + từ bắt đầu bằng phụ âm: a cat, a dog.",
      "an + từ bắt đầu bằng nguyên âm a, e, i, o, u: an apple."
    ],
    "concept": [
      "\"a\" và \"an\" đều có nghĩa là \"một\", đứng trước tên một đồ vật, con vật.",
      "Dùng \"an\" khi từ phía sau bắt đầu bằng âm a, e, i, o, u; còn lại dùng \"a\"."
    ],
    "examples": [
      {
        "text": "I have a dog.",
        "ipa": "/aɪ hæv ə dɒɡ/",
        "meaning": "Mình có một con chó."
      },
      {
        "text": "I have an apple.",
        "ipa": "/aɪ hæv ən ˈæpl/",
        "meaning": "Mình có một quả táo."
      },
      {
        "text": "I see an egg.",
        "ipa": "/aɪ siː ən eɡ/",
        "meaning": "Mình nhìn thấy một quả trứng."
      }
    ]
  },
  {
    "id": "en-1-grammar-3",
    "grade": 1,
    "category": "grammar",
    "no": 3,
    "title": "I like ...",
    "shortTitle": "I like ...",
    "titleVi": "Mình thích ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I like + đồ vật / món ăn.",
      "Dùng để nói điều mình thích."
    ],
    "concept": [
      "Dùng \"I like ...\" để nói với mọi người về đồ vật, món ăn hay con vật mà mình yêu thích."
    ],
    "examples": [
      {
        "text": "I like fish.",
        "ipa": "/aɪ laɪk fɪʃ/",
        "meaning": "Mình thích cá."
      },
      {
        "text": "I like milk.",
        "ipa": "/aɪ laɪk mɪlk/",
        "meaning": "Mình thích sữa."
      },
      {
        "text": "I like cakes.",
        "ipa": "/aɪ laɪk keɪks/",
        "meaning": "Mình thích bánh ngọt."
      }
    ]
  },
  {
    "id": "en-1-grammar-4",
    "grade": 1,
    "category": "grammar",
    "no": 4,
    "title": "Hello / Goodbye",
    "shortTitle": "Hello / Goodbye",
    "titleVi": "Chào hỏi",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hello / Hi + tên: chào khi gặp.",
      "Goodbye / Bye: chào khi chia tay."
    ],
    "concept": [
      "Dùng \"Hello\" hoặc \"Hi\" để chào khi gặp ai đó, \"Goodbye\" hoặc \"Bye\" để chào khi tạm biệt."
    ],
    "examples": [
      {
        "text": "Hello. I'm Bill.",
        "ipa": "/həˈləʊ. aɪm bɪl/",
        "meaning": "Xin chào. Mình là Bill."
      },
      {
        "text": "Hi, Mai.",
        "ipa": "/haɪ, maɪ/",
        "meaning": "Chào Mai."
      },
      {
        "text": "Goodbye.",
        "ipa": "/ˌɡʊdˈbaɪ/",
        "meaning": "Tạm biệt."
      }
    ]
  },
  {
    "id": "en-1-grammar-5",
    "grade": 1,
    "category": "grammar",
    "no": 5,
    "title": "I have ...",
    "shortTitle": "I have ...",
    "titleVi": "Mình có ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I have + a / an + đồ vật."
    ],
    "concept": [
      "Dùng \"I have ...\" để nói mình có một đồ vật, con vật nào đó."
    ],
    "examples": [
      {
        "text": "I have a cake.",
        "ipa": "/aɪ hæv ə keɪk/",
        "meaning": "Mình có một cái bánh."
      },
      {
        "text": "I have a bag.",
        "ipa": "/aɪ hæv ə bæɡ/",
        "meaning": "Mình có một cái túi."
      },
      {
        "text": "I have an egg.",
        "ipa": "/aɪ hæv ən eɡ/",
        "meaning": "Mình có một quả trứng."
      }
    ]
  },
  {
    "id": "en-1-grammar-6",
    "grade": 1,
    "category": "grammar",
    "no": 6,
    "title": "I see ...",
    "shortTitle": "I see ...",
    "titleVi": "Mình nhìn thấy ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I see + a / an + đồ vật / con vật."
    ],
    "concept": [
      "Dùng \"I see ...\" để kể lại mình đang nhìn thấy gì."
    ],
    "examples": [
      {
        "text": "I see a goat.",
        "ipa": "/aɪ siː ə ɡəʊt/",
        "meaning": "Mình nhìn thấy một con dê."
      },
      {
        "text": "I see a bus.",
        "ipa": "/aɪ siː ə bʌs/",
        "meaning": "Mình nhìn thấy xe buýt."
      },
      {
        "text": "I see a monkey.",
        "ipa": "/aɪ siː ə ˈmʌŋki/",
        "meaning": "Mình nhìn thấy một con khỉ."
      }
    ]
  },
  {
    "id": "en-1-grammar-7",
    "grade": 1,
    "category": "grammar",
    "no": 7,
    "title": "Here's ...",
    "shortTitle": "Here's ...",
    "titleVi": "Đây là ... (đưa cho bạn)",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Here's = Here is: dùng khi đưa hoặc chỉ cho ai một thứ."
    ],
    "concept": [
      "\"Here's\" là viết tắt của \"Here is\", dùng khi đưa cho ai đó một thứ hoặc chỉ cho họ xem."
    ],
    "examples": [
      {
        "text": "Here's a pen.",
        "ipa": "/hɪəz ə pen/",
        "meaning": "Đây là cái bút."
      },
      {
        "text": "Here's a book.",
        "ipa": "/hɪəz ə bʊk/",
        "meaning": "Đây là quyển sách."
      },
      {
        "text": "Here's my bag.",
        "ipa": "/hɪəz maɪ bæɡ/",
        "meaning": "Đây là cái túi của mình."
      }
    ]
  },
  {
    "id": "en-1-grammar-8",
    "grade": 1,
    "category": "grammar",
    "no": 8,
    "title": "Look at ...",
    "shortTitle": "Look at ...",
    "titleVi": "Nhìn ... kìa",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Look at + the + đồ vật / con vật: rủ bạn cùng nhìn."
    ],
    "concept": [
      "Dùng \"Look at ...\" để rủ bạn cùng nhìn một thứ gì đó."
    ],
    "examples": [
      {
        "text": "Look at the window.",
        "ipa": "/lʊk ət ðə ˈwɪndəʊ/",
        "meaning": "Nhìn cửa sổ kìa."
      },
      {
        "text": "Look at the lion.",
        "ipa": "/lʊk ət ðə ˈlaɪən/",
        "meaning": "Nhìn con sư tử kìa."
      },
      {
        "text": "Look at the sun.",
        "ipa": "/lʊk ət ðə sʌn/",
        "meaning": "Nhìn mặt trời kìa."
      }
    ]
  },
  {
    "id": "en-1-grammar-9",
    "grade": 1,
    "category": "grammar",
    "no": 9,
    "title": "This is my ...",
    "shortTitle": "This is my ...",
    "titleVi": "Đây là ... của mình",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "This is my + người / đồ vật / bộ phận cơ thể."
    ],
    "concept": [
      "Dùng \"This is my ...\" để giới thiệu người thân, đồ vật hoặc bộ phận cơ thể của mình."
    ],
    "examples": [
      {
        "text": "This is my father.",
        "ipa": "/ðɪs ɪz maɪ ˈfɑːðə/",
        "meaning": "Đây là bố của mình."
      },
      {
        "text": "This is my hand.",
        "ipa": "/ðɪs ɪz maɪ hænd/",
        "meaning": "Đây là bàn tay của mình."
      },
      {
        "text": "This is my nose.",
        "ipa": "/ðɪs ɪz maɪ nəʊz/",
        "meaning": "Đây là cái mũi của mình."
      }
    ]
  },
  {
    "id": "en-2-unit-1",
    "grade": 2,
    "category": "unit",
    "no": 1,
    "title": "Unit 1: At my birthday party",
    "shortTitle": "At my birthday party",
    "titleVi": "Ở bữa tiệc sinh nhật",
    "titleIpa": "/ˈjuːnɪt wʌn ət maɪ ˈbɜːθdeɪ ˈpɑːti/",
    "words": [
      {
        "text": "pizza",
        "ipa": "/ˈpiːtsə/",
        "meaning": "bánh pizza"
      },
      {
        "text": "popcorn",
        "ipa": "/ˈpɒpkɔːn/",
        "meaning": "bỏng ngô"
      },
      {
        "text": "pasta",
        "ipa": "/ˈpæstə/",
        "meaning": "mì Ý"
      },
      {
        "text": "party",
        "ipa": "/ˈpɑːti/",
        "meaning": "bữa tiệc"
      }
    ],
    "sentences": [
      {
        "text": "I like pizza.",
        "ipa": "/aɪ laɪk ˈpiːtsə/",
        "meaning": "Mình thích bánh pizza."
      },
      {
        "text": "Happy birthday!",
        "ipa": "/ˌhæpi ˈbɜːθdeɪ/",
        "meaning": "Chúc mừng sinh nhật!"
      },
      {
        "text": "I like popcorn.",
        "ipa": "/aɪ laɪk ˈpɒpkɔːn/",
        "meaning": "Mình thích bỏng ngô."
      }
    ]
  },
  {
    "id": "en-2-unit-2",
    "grade": 2,
    "category": "unit",
    "no": 2,
    "title": "Unit 2: In the backyard",
    "shortTitle": "In the backyard",
    "titleVi": "Ở sân sau",
    "titleIpa": "/ˈjuːnɪt tuː ɪn ðə ˌbækˈjɑːd/",
    "words": [
      {
        "text": "kite",
        "ipa": "/kaɪt/",
        "meaning": "con diều"
      },
      {
        "text": "kitten",
        "ipa": "/ˈkɪtn/",
        "meaning": "mèo con"
      },
      {
        "text": "bike",
        "ipa": "/baɪk/",
        "meaning": "xe đạp"
      },
      {
        "text": "key",
        "ipa": "/kiː/",
        "meaning": "chìa khóa"
      }
    ],
    "sentences": [
      {
        "text": "I'm flying a kite.",
        "ipa": "/aɪm ˈflaɪɪŋ ə kaɪt/",
        "meaning": "Mình đang thả diều."
      },
      {
        "text": "I can see a kitten.",
        "ipa": "/aɪ kæn siː ə ˈkɪtn/",
        "meaning": "Mình nhìn thấy một chú mèo con."
      },
      {
        "text": "This is my bike.",
        "ipa": "/ðɪs ɪz maɪ baɪk/",
        "meaning": "Đây là xe đạp của mình."
      }
    ]
  },
  {
    "id": "en-2-unit-3",
    "grade": 2,
    "category": "unit",
    "no": 3,
    "title": "Unit 3: At the seaside",
    "shortTitle": "At the seaside",
    "titleVi": "Ở bờ biển",
    "titleIpa": "/ˈjuːnɪt θriː ət ðə ˈsiːsaɪd/",
    "words": [
      {
        "text": "sea",
        "ipa": "/siː/",
        "meaning": "biển"
      },
      {
        "text": "sand",
        "ipa": "/sænd/",
        "meaning": "cát"
      },
      {
        "text": "sail",
        "ipa": "/seɪl/",
        "meaning": "cánh buồm"
      },
      {
        "text": "sun",
        "ipa": "/sʌn/",
        "meaning": "mặt trời"
      }
    ],
    "sentences": [
      {
        "text": "I can see the sea.",
        "ipa": "/aɪ kæn siː ðə siː/",
        "meaning": "Mình có thể nhìn thấy biển."
      },
      {
        "text": "I can see the sun.",
        "ipa": "/aɪ kæn siː ðə sʌn/",
        "meaning": "Mình nhìn thấy mặt trời."
      },
      {
        "text": "I'm playing in the sand.",
        "ipa": "/aɪm ˈpleɪɪŋ ɪn ðə sænd/",
        "meaning": "Mình đang chơi cát."
      }
    ]
  },
  {
    "id": "en-2-unit-4",
    "grade": 2,
    "category": "unit",
    "no": 4,
    "title": "Unit 4: In the countryside",
    "shortTitle": "In the countryside",
    "titleVi": "Ở nông thôn",
    "titleIpa": "/ˈjuːnɪt fɔː ɪn ðə ˈkʌntrisaɪd/",
    "words": [
      {
        "text": "rainbow",
        "ipa": "/ˈreɪnbəʊ/",
        "meaning": "cầu vồng"
      },
      {
        "text": "river",
        "ipa": "/ˈrɪvə(r)/",
        "meaning": "dòng sông"
      },
      {
        "text": "road",
        "ipa": "/rəʊd/",
        "meaning": "con đường"
      },
      {
        "text": "rabbit",
        "ipa": "/ˈræbɪt/",
        "meaning": "con thỏ"
      }
    ],
    "sentences": [
      {
        "text": "There is a rainbow.",
        "ipa": "/ðeər ɪz ə ˈreɪnbəʊ/",
        "meaning": "Có một cầu vồng."
      },
      {
        "text": "There is a river.",
        "ipa": "/ðeər ɪz ə ˈrɪvə/",
        "meaning": "Có một dòng sông."
      },
      {
        "text": "I can see a rabbit.",
        "ipa": "/aɪ kæn siː ə ˈræbɪt/",
        "meaning": "Mình nhìn thấy một con thỏ."
      }
    ]
  },
  {
    "id": "en-2-unit-5",
    "grade": 2,
    "category": "unit",
    "no": 5,
    "title": "Unit 5: In the classroom",
    "shortTitle": "In the classroom",
    "titleVi": "Trong lớp học",
    "titleIpa": "/ˈjuːnɪt faɪv ɪn ðə ˈklɑːsruːm/",
    "words": [
      {
        "text": "quiz",
        "ipa": "/kwɪz/",
        "meaning": "câu đố"
      },
      {
        "text": "question",
        "ipa": "/ˈkwestʃən/",
        "meaning": "câu hỏi"
      },
      {
        "text": "square",
        "ipa": "/skweə(r)/",
        "meaning": "hình vuông"
      },
      {
        "text": "queen",
        "ipa": "/kwiːn/",
        "meaning": "nữ hoàng"
      }
    ],
    "sentences": [
      {
        "text": "Let's do the quiz.",
        "ipa": "/lets duː ðə kwɪz/",
        "meaning": "Cùng làm câu đố nhé."
      },
      {
        "text": "What's this?",
        "ipa": "/wɒts ðɪs/",
        "meaning": "Đây là cái gì?"
      },
      {
        "text": "It's a square.",
        "ipa": "/ɪts ə skweə/",
        "meaning": "Đó là hình vuông."
      }
    ]
  },
  {
    "id": "en-2-unit-6",
    "grade": 2,
    "category": "unit",
    "no": 6,
    "title": "Unit 6: On the farm",
    "shortTitle": "On the farm",
    "titleVi": "Ở trang trại",
    "titleIpa": "/ˈjuːnɪt sɪks ɒn ðə fɑːm/",
    "words": [
      {
        "text": "box",
        "ipa": "/bɒks/",
        "meaning": "cái hộp"
      },
      {
        "text": "fox",
        "ipa": "/fɒks/",
        "meaning": "con cáo"
      },
      {
        "text": "ox",
        "ipa": "/ɒks/",
        "meaning": "con bò đực"
      },
      {
        "text": "six",
        "ipa": "/sɪks/",
        "meaning": "số sáu"
      }
    ],
    "sentences": [
      {
        "text": "I can see a fox.",
        "ipa": "/aɪ kæn siː ə fɒks/",
        "meaning": "Mình nhìn thấy một con cáo."
      },
      {
        "text": "There is an ox.",
        "ipa": "/ðeər ɪz ən ɒks/",
        "meaning": "Có một con bò."
      },
      {
        "text": "I have six boxes.",
        "ipa": "/aɪ hæv sɪks ˈbɒksɪz/",
        "meaning": "Mình có sáu cái hộp."
      }
    ]
  },
  {
    "id": "en-2-unit-7",
    "grade": 2,
    "category": "unit",
    "no": 7,
    "title": "Unit 7: In the kitchen",
    "shortTitle": "In the kitchen",
    "titleVi": "Trong nhà bếp",
    "titleIpa": "/ˈjuːnɪt ˈsevn ɪn ðə ˈkɪtʃɪn/",
    "words": [
      {
        "text": "jam",
        "ipa": "/dʒæm/",
        "meaning": "mứt"
      },
      {
        "text": "juice",
        "ipa": "/dʒuːs/",
        "meaning": "nước ép"
      },
      {
        "text": "jelly",
        "ipa": "/ˈdʒeli/",
        "meaning": "thạch"
      },
      {
        "text": "jar",
        "ipa": "/dʒɑː(r)/",
        "meaning": "cái lọ"
      }
    ],
    "sentences": [
      {
        "text": "I'd like some juice.",
        "ipa": "/aɪd laɪk səm dʒuːs/",
        "meaning": "Mình muốn uống nước ép."
      },
      {
        "text": "I'd like some jam.",
        "ipa": "/aɪd laɪk səm dʒæm/",
        "meaning": "Mình muốn một ít mứt."
      },
      {
        "text": "I like jelly.",
        "ipa": "/aɪ laɪk ˈdʒeli/",
        "meaning": "Mình thích thạch."
      }
    ]
  },
  {
    "id": "en-2-unit-8",
    "grade": 2,
    "category": "unit",
    "no": 8,
    "title": "Unit 8: In the village",
    "shortTitle": "In the village",
    "titleVi": "Trong làng",
    "titleIpa": "/ˈjuːnɪt eɪt ɪn ðə ˈvɪlɪdʒ/",
    "words": [
      {
        "text": "van",
        "ipa": "/væn/",
        "meaning": "xe tải nhỏ"
      },
      {
        "text": "vase",
        "ipa": "/vɑːz/",
        "meaning": "bình hoa"
      },
      {
        "text": "village",
        "ipa": "/ˈvɪlɪdʒ/",
        "meaning": "ngôi làng"
      },
      {
        "text": "volleyball",
        "ipa": "/ˈvɒlibɔːl/",
        "meaning": "bóng chuyền"
      }
    ],
    "sentences": [
      {
        "text": "This is my village.",
        "ipa": "/ðɪs ɪz maɪ ˈvɪlɪdʒ/",
        "meaning": "Đây là làng của mình."
      },
      {
        "text": "This is a vase.",
        "ipa": "/ðɪs ɪz ə vɑːz/",
        "meaning": "Đây là cái bình hoa."
      },
      {
        "text": "I like volleyball.",
        "ipa": "/aɪ laɪk ˈvɒlibɔːl/",
        "meaning": "Mình thích bóng chuyền."
      }
    ]
  },
  {
    "id": "en-2-unit-9",
    "grade": 2,
    "category": "unit",
    "no": 9,
    "title": "Unit 9: In the grocery store",
    "shortTitle": "In the grocery store",
    "titleVi": "Ở cửa hàng tạp hóa",
    "titleIpa": "/ˈjuːnɪt naɪn ɪn ðə ˈɡrəʊsəri stɔː/",
    "words": [
      {
        "text": "yogurt",
        "ipa": "/ˈjɒɡət/",
        "meaning": "sữa chua"
      },
      {
        "text": "yams",
        "ipa": "/jæmz/",
        "meaning": "khoai lang"
      },
      {
        "text": "yo-yo",
        "ipa": "/ˈjəʊjəʊ/",
        "meaning": "cái yo-yo"
      },
      {
        "text": "yellow",
        "ipa": "/ˈjeləʊ/",
        "meaning": "màu vàng"
      }
    ],
    "sentences": [
      {
        "text": "I want some yogurt.",
        "ipa": "/aɪ wɒnt səm ˈjɒɡət/",
        "meaning": "Mình muốn ăn sữa chua."
      },
      {
        "text": "I want some yams.",
        "ipa": "/aɪ wɒnt səm jæmz/",
        "meaning": "Mình muốn một ít khoai lang."
      },
      {
        "text": "This is a yellow yo-yo.",
        "ipa": "/ðɪs ɪz ə ˈjeləʊ ˈjəʊjəʊ/",
        "meaning": "Đây là cái yo-yo màu vàng."
      }
    ]
  },
  {
    "id": "en-2-unit-10",
    "grade": 2,
    "category": "unit",
    "no": 10,
    "title": "Unit 10: At the zoo",
    "shortTitle": "At the zoo",
    "titleVi": "Ở sở thú",
    "titleIpa": "/ˈjuːnɪt ten ət ðə zuː/",
    "words": [
      {
        "text": "zebra",
        "ipa": "/ˈzebrə/",
        "meaning": "ngựa vằn"
      },
      {
        "text": "zoo",
        "ipa": "/zuː/",
        "meaning": "sở thú"
      },
      {
        "text": "zero",
        "ipa": "/ˈzɪərəʊ/",
        "meaning": "số không"
      },
      {
        "text": "zip",
        "ipa": "/zɪp/",
        "meaning": "khóa kéo"
      }
    ],
    "sentences": [
      {
        "text": "Look at the zebra.",
        "ipa": "/lʊk ət ðə ˈzebrə/",
        "meaning": "Nhìn con ngựa vằn kìa."
      },
      {
        "text": "I can see a zebra.",
        "ipa": "/aɪ kæn siː ə ˈzebrə/",
        "meaning": "Mình nhìn thấy một con ngựa vằn."
      },
      {
        "text": "We're at the zoo.",
        "ipa": "/wɪər ət ðə zuː/",
        "meaning": "Chúng mình đang ở sở thú."
      }
    ]
  },
  {
    "id": "en-2-unit-11",
    "grade": 2,
    "category": "unit",
    "no": 11,
    "title": "Unit 11: In the playground",
    "shortTitle": "In the playground",
    "titleVi": "Ở sân chơi",
    "titleIpa": "/ˈjuːnɪt ɪˈlevn ɪn ðə ˈpleɪɡraʊnd/",
    "words": [
      {
        "text": "run",
        "ipa": "/rʌn/",
        "meaning": "chạy"
      },
      {
        "text": "jump",
        "ipa": "/dʒʌmp/",
        "meaning": "nhảy"
      },
      {
        "text": "climb",
        "ipa": "/klaɪm/",
        "meaning": "leo trèo"
      },
      {
        "text": "slide",
        "ipa": "/slaɪd/",
        "meaning": "cầu trượt"
      }
    ],
    "sentences": [
      {
        "text": "They're running.",
        "ipa": "/ðeə ˈrʌnɪŋ/",
        "meaning": "Các bạn ấy đang chạy."
      },
      {
        "text": "They're jumping.",
        "ipa": "/ðeə ˈdʒʌmpɪŋ/",
        "meaning": "Họ đang nhảy."
      },
      {
        "text": "I'm climbing.",
        "ipa": "/aɪm ˈklaɪmɪŋ/",
        "meaning": "Mình đang leo trèo."
      }
    ]
  },
  {
    "id": "en-2-unit-12",
    "grade": 2,
    "category": "unit",
    "no": 12,
    "title": "Unit 12: At the cafe",
    "shortTitle": "At the cafe",
    "titleVi": "Ở quán cà phê",
    "titleIpa": "/ˈjuːnɪt twelv ət ðə ˈkæfeɪ/",
    "words": [
      {
        "text": "cake",
        "ipa": "/keɪk/",
        "meaning": "bánh ngọt"
      },
      {
        "text": "milk",
        "ipa": "/mɪlk/",
        "meaning": "sữa"
      },
      {
        "text": "tea",
        "ipa": "/tiː/",
        "meaning": "trà"
      },
      {
        "text": "sandwich",
        "ipa": "/ˈsænwɪtʃ/",
        "meaning": "bánh mì kẹp"
      }
    ],
    "sentences": [
      {
        "text": "Would you like some milk?",
        "ipa": "/wʊd juː laɪk səm mɪlk/",
        "meaning": "Bạn có muốn uống sữa không?"
      },
      {
        "text": "Yes, please.",
        "ipa": "/jes, pliːz/",
        "meaning": "Vâng, cảm ơn."
      },
      {
        "text": "I'd like a sandwich.",
        "ipa": "/aɪd laɪk ə ˈsænwɪtʃ/",
        "meaning": "Mình muốn một cái bánh mì kẹp."
      }
    ]
  },
  {
    "id": "en-2-unit-13",
    "grade": 2,
    "category": "unit",
    "no": 13,
    "title": "Unit 13: In the maths class",
    "shortTitle": "In the maths class",
    "titleVi": "Trong giờ học toán",
    "titleIpa": "/ˈjuːnɪt ˌθɜːˈtiːn ɪn ðə mæθs klɑːs/",
    "words": [
      {
        "text": "one",
        "ipa": "/wʌn/",
        "meaning": "số một"
      },
      {
        "text": "two",
        "ipa": "/tuː/",
        "meaning": "số hai"
      },
      {
        "text": "three",
        "ipa": "/θriː/",
        "meaning": "số ba"
      },
      {
        "text": "ten",
        "ipa": "/ten/",
        "meaning": "số mười"
      }
    ],
    "sentences": [
      {
        "text": "How many pens?",
        "ipa": "/haʊ ˈmeni penz/",
        "meaning": "Có bao nhiêu cái bút?"
      },
      {
        "text": "Ten pens.",
        "ipa": "/ten penz/",
        "meaning": "Mười cái bút."
      },
      {
        "text": "How many books?",
        "ipa": "/haʊ ˈmeni bʊks/",
        "meaning": "Có bao nhiêu quyển sách?"
      },
      {
        "text": "Three books.",
        "ipa": "/θriː bʊks/",
        "meaning": "Ba quyển sách."
      }
    ]
  },
  {
    "id": "en-2-unit-14",
    "grade": 2,
    "category": "unit",
    "no": 14,
    "title": "Unit 14: At home",
    "shortTitle": "At home",
    "titleVi": "Ở nhà",
    "titleIpa": "/ˈjuːnɪt ˌfɔːˈtiːn ət həʊm/",
    "words": [
      {
        "text": "sofa",
        "ipa": "/ˈsəʊfə/",
        "meaning": "ghế sô-pha"
      },
      {
        "text": "lamp",
        "ipa": "/læmp/",
        "meaning": "cái đèn"
      },
      {
        "text": "table",
        "ipa": "/ˈteɪbl/",
        "meaning": "cái bàn"
      },
      {
        "text": "clock",
        "ipa": "/klɒk/",
        "meaning": "đồng hồ"
      }
    ],
    "sentences": [
      {
        "text": "The clock is on the wall.",
        "ipa": "/ðə klɒk ɪz ɒn ðə wɔːl/",
        "meaning": "Đồng hồ ở trên tường."
      },
      {
        "text": "The lamp is on the table.",
        "ipa": "/ðə læmp ɪz ɒn ðə ˈteɪbl/",
        "meaning": "Cái đèn ở trên bàn."
      },
      {
        "text": "The cat is on the sofa.",
        "ipa": "/ðə kæt ɪz ɒn ðə ˈsəʊfə/",
        "meaning": "Con mèo ở trên ghế sô-pha."
      }
    ]
  },
  {
    "id": "en-2-unit-15",
    "grade": 2,
    "category": "unit",
    "no": 15,
    "title": "Unit 15: In the clothes shop",
    "shortTitle": "In the clothes shop",
    "titleVi": "Ở cửa hàng quần áo",
    "titleIpa": "/ˈjuːnɪt ˌfɪfˈtiːn ɪn ðə kləʊðz ʃɒp/",
    "words": [
      {
        "text": "dress",
        "ipa": "/dres/",
        "meaning": "váy liền"
      },
      {
        "text": "shirt",
        "ipa": "/ʃɜːt/",
        "meaning": "áo sơ mi"
      },
      {
        "text": "shoes",
        "ipa": "/ʃuːz/",
        "meaning": "đôi giày"
      },
      {
        "text": "socks",
        "ipa": "/sɒks/",
        "meaning": "đôi tất"
      }
    ],
    "sentences": [
      {
        "text": "I like this dress.",
        "ipa": "/aɪ laɪk ðɪs dres/",
        "meaning": "Mình thích chiếc váy này."
      },
      {
        "text": "I like these shoes.",
        "ipa": "/aɪ laɪk ðiːz ʃuːz/",
        "meaning": "Mình thích đôi giày này."
      },
      {
        "text": "This shirt is nice.",
        "ipa": "/ðɪs ʃɜːt ɪz naɪs/",
        "meaning": "Chiếc áo sơ mi này đẹp."
      }
    ]
  },
  {
    "id": "en-2-unit-16",
    "grade": 2,
    "category": "unit",
    "no": 16,
    "title": "Unit 16: At the campsite",
    "shortTitle": "At the campsite",
    "titleVi": "Ở khu cắm trại",
    "titleIpa": "/ˈjuːnɪt ˌsɪksˈtiːn ət ðə ˈkæmpsaɪt/",
    "words": [
      {
        "text": "tent",
        "ipa": "/tent/",
        "meaning": "cái lều"
      },
      {
        "text": "campfire",
        "ipa": "/ˈkæmpfaɪə(r)/",
        "meaning": "lửa trại"
      },
      {
        "text": "torch",
        "ipa": "/tɔːtʃ/",
        "meaning": "đèn pin"
      },
      {
        "text": "tree",
        "ipa": "/triː/",
        "meaning": "cái cây"
      }
    ],
    "sentences": [
      {
        "text": "We're in the tent.",
        "ipa": "/wɪər ɪn ðə tent/",
        "meaning": "Chúng mình đang ở trong lều."
      },
      {
        "text": "Look at the campfire.",
        "ipa": "/lʊk ət ðə ˈkæmpfaɪə/",
        "meaning": "Nhìn đống lửa trại kìa."
      },
      {
        "text": "I have a torch.",
        "ipa": "/aɪ hæv ə tɔːtʃ/",
        "meaning": "Mình có một cái đèn pin."
      }
    ]
  },
  {
    "id": "en-2-grammar-1",
    "grade": 2,
    "category": "grammar",
    "no": 1,
    "title": "I can see ...",
    "shortTitle": "I can see ...",
    "titleVi": "Mình có thể nhìn thấy ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I can see + a / an + đồ vật / con vật."
    ],
    "concept": [
      "Dùng \"I can see ...\" để kể lại những gì mình đang nhìn thấy xung quanh."
    ],
    "examples": [
      {
        "text": "I can see a kite.",
        "ipa": "/aɪ kæn siː ə kaɪt/",
        "meaning": "Mình nhìn thấy một con diều."
      },
      {
        "text": "I can see the sea.",
        "ipa": "/aɪ kæn siː ðə siː/",
        "meaning": "Mình nhìn thấy biển."
      },
      {
        "text": "I can see a rainbow.",
        "ipa": "/aɪ kæn siː ə ˈreɪnbəʊ/",
        "meaning": "Mình nhìn thấy cầu vồng."
      }
    ]
  },
  {
    "id": "en-2-grammar-2",
    "grade": 2,
    "category": "grammar",
    "no": 2,
    "title": "There is ...",
    "shortTitle": "There is ...",
    "titleVi": "Có một ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "There is + a / an + đồ vật: có một thứ gì đó."
    ],
    "concept": [
      "Dùng \"There is ...\" để cho biết ở đâu đó có một thứ gì (một đồ vật, một con vật)."
    ],
    "examples": [
      {
        "text": "There is a river.",
        "ipa": "/ðeər ɪz ə ˈrɪvə/",
        "meaning": "Có một dòng sông."
      },
      {
        "text": "There is a fox.",
        "ipa": "/ðeər ɪz ə fɒks/",
        "meaning": "Có một con cáo."
      },
      {
        "text": "There is a clock on the wall.",
        "ipa": "/ðeər ɪz ə klɒk ɒn ðə wɔːl/",
        "meaning": "Có một cái đồng hồ trên tường."
      }
    ]
  },
  {
    "id": "en-2-grammar-3",
    "grade": 2,
    "category": "grammar",
    "no": 3,
    "title": "Would you like ...?",
    "shortTitle": "Would you like ...?",
    "titleVi": "Bạn có muốn ... không?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Would you like + some + đồ ăn / đồ uống?",
      "Trả lời: Yes, please. / No, thank you."
    ],
    "concept": [
      "Dùng \"Would you like ...?\" để mời ai đó ăn hoặc uống một cách lịch sự.",
      "Trả lời \"Yes, please\" để đồng ý, \"No, thank you\" để từ chối."
    ],
    "examples": [
      {
        "text": "Would you like some juice?",
        "ipa": "/wʊd juː laɪk səm dʒuːs/",
        "meaning": "Bạn có muốn uống nước ép không?"
      },
      {
        "text": "Yes, please.",
        "ipa": "/jes, pliːz/",
        "meaning": "Vâng, cảm ơn."
      },
      {
        "text": "No, thank you.",
        "ipa": "/nəʊ, θæŋk juː/",
        "meaning": "Không, cảm ơn bạn."
      }
    ]
  },
  {
    "id": "en-2-grammar-4",
    "grade": 2,
    "category": "grammar",
    "no": 4,
    "title": "What's this?",
    "shortTitle": "What's this?",
    "titleVi": "Đây là cái gì?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's this?",
      "Trả lời: It's a / an + đồ vật."
    ],
    "concept": [
      "Dùng \"What's this?\" để hỏi tên một đồ vật ở gần mình; trả lời bằng \"It's a / an ...\"."
    ],
    "examples": [
      {
        "text": "What's this?",
        "ipa": "/wɒts ðɪs/",
        "meaning": "Đây là cái gì?"
      },
      {
        "text": "It's a kite.",
        "ipa": "/ɪts ə kaɪt/",
        "meaning": "Đó là con diều."
      },
      {
        "text": "It's an ox.",
        "ipa": "/ɪts ən ɒks/",
        "meaning": "Đó là con bò."
      }
    ]
  },
  {
    "id": "en-2-grammar-5",
    "grade": 2,
    "category": "grammar",
    "no": 5,
    "title": "Where's the ...?",
    "shortTitle": "Where's the ...?",
    "titleVi": "... ở đâu?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: Where's the + đồ vật?",
      "Trả lời: It's on / in / under + the + nơi chốn."
    ],
    "concept": [
      "Dùng \"Where's the ...?\" để hỏi một đồ vật đang ở đâu.",
      "Trả lời bằng giới từ chỉ vị trí: on (trên), in (trong), under (dưới)."
    ],
    "examples": [
      {
        "text": "Where's the clock?",
        "ipa": "/weəz ðə klɒk/",
        "meaning": "Cái đồng hồ ở đâu?"
      },
      {
        "text": "It's on the wall.",
        "ipa": "/ɪts ɒn ðə wɔːl/",
        "meaning": "Nó ở trên tường."
      },
      {
        "text": "The cat is under the table.",
        "ipa": "/ðə kæt ɪz ˈʌndə ðə ˈteɪbl/",
        "meaning": "Con mèo ở dưới gầm bàn."
      }
    ]
  },
  {
    "id": "en-2-grammar-6",
    "grade": 2,
    "category": "grammar",
    "no": 6,
    "title": "How many ...?",
    "shortTitle": "How many ...?",
    "titleVi": "Có bao nhiêu ...?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: How many + danh từ số nhiều?",
      "Trả lời: số + danh từ số nhiều."
    ],
    "concept": [
      "Dùng \"How many ...?\" để hỏi số lượng; danh từ phía sau luôn ở dạng số nhiều."
    ],
    "examples": [
      {
        "text": "How many pens?",
        "ipa": "/haʊ ˈmeni penz/",
        "meaning": "Có bao nhiêu cái bút?"
      },
      {
        "text": "Ten pens.",
        "ipa": "/ten penz/",
        "meaning": "Mười cái bút."
      },
      {
        "text": "How many apples?",
        "ipa": "/haʊ ˈmeni ˈæplz/",
        "meaning": "Có bao nhiêu quả táo?"
      }
    ]
  },
  {
    "id": "en-2-grammar-7",
    "grade": 2,
    "category": "grammar",
    "no": 7,
    "title": "Let's ...",
    "shortTitle": "Let's ...",
    "titleVi": "Chúng mình hãy ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Let's + động từ: rủ bạn cùng làm."
    ],
    "concept": [
      "\"Let's\" là viết tắt của \"Let us\", dùng để rủ bạn bè cùng làm một việc."
    ],
    "examples": [
      {
        "text": "Let's do the quiz.",
        "ipa": "/lets duː ðə kwɪz/",
        "meaning": "Chúng mình làm câu đố nhé."
      },
      {
        "text": "Let's play.",
        "ipa": "/lets pleɪ/",
        "meaning": "Chúng mình chơi nhé."
      },
      {
        "text": "Let's go to the zoo.",
        "ipa": "/lets ɡəʊ tə ðə zuː/",
        "meaning": "Chúng mình đi sở thú nhé."
      }
    ]
  },
  {
    "id": "en-2-grammar-8",
    "grade": 2,
    "category": "grammar",
    "no": 8,
    "title": "I'm + V-ing",
    "shortTitle": "I'm + V-ing",
    "titleVi": "Mình đang ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I'm / They're + động từ thêm -ing: đang làm gì."
    ],
    "concept": [
      "Dùng \"I'm / They're + V-ing\" để nói việc đang làm ngay lúc này."
    ],
    "examples": [
      {
        "text": "I'm flying a kite.",
        "ipa": "/aɪm ˈflaɪɪŋ ə kaɪt/",
        "meaning": "Mình đang thả diều."
      },
      {
        "text": "They're running.",
        "ipa": "/ðeə ˈrʌnɪŋ/",
        "meaning": "Họ đang chạy."
      },
      {
        "text": "We're in the tent.",
        "ipa": "/wɪər ɪn ðə tent/",
        "meaning": "Chúng mình đang ở trong lều."
      }
    ]
  },
  {
    "id": "en-2-grammar-9",
    "grade": 2,
    "category": "grammar",
    "no": 9,
    "title": "I want ...",
    "shortTitle": "I want ...",
    "titleVi": "Mình muốn ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I want + some + đồ ăn / đồ uống.",
      "I'd like ... lịch sự hơn I want ..."
    ],
    "concept": [
      "Dùng \"I want ...\" để nói điều mình muốn; \"I'd like ...\" có cùng nghĩa nhưng lịch sự hơn."
    ],
    "examples": [
      {
        "text": "I want some yogurt.",
        "ipa": "/aɪ wɒnt səm ˈjɒɡət/",
        "meaning": "Mình muốn một ít sữa chua."
      },
      {
        "text": "I'd like some juice.",
        "ipa": "/aɪd laɪk səm dʒuːs/",
        "meaning": "Mình muốn một ít nước ép."
      },
      {
        "text": "I want a sandwich.",
        "ipa": "/aɪ wɒnt ə ˈsænwɪtʃ/",
        "meaning": "Mình muốn một cái bánh mì kẹp."
      }
    ]
  },
  {
    "id": "en-3-unit-1",
    "grade": 3,
    "category": "unit",
    "no": 1,
    "title": "Unit 1: Hello",
    "shortTitle": "Hello",
    "titleVi": "Xin chào",
    "titleIpa": "/ˈjuːnɪt wʌn həˈləʊ/",
    "words": [
      {
        "text": "hello",
        "ipa": "/həˈləʊ/",
        "meaning": "xin chào"
      },
      {
        "text": "hi",
        "ipa": "/haɪ/",
        "meaning": "chào"
      },
      {
        "text": "goodbye",
        "ipa": "/ˌɡʊdˈbaɪ/",
        "meaning": "tạm biệt"
      },
      {
        "text": "bye",
        "ipa": "/baɪ/",
        "meaning": "tạm biệt"
      }
    ],
    "sentences": [
      {
        "text": "Hello. I'm Mai.",
        "ipa": "/həˈləʊ. aɪm maɪ/",
        "meaning": "Xin chào. Mình là Mai."
      },
      {
        "text": "How are you?",
        "ipa": "/haʊ ɑː juː/",
        "meaning": "Bạn khỏe không?"
      },
      {
        "text": "Fine, thank you.",
        "ipa": "/faɪn, θæŋk juː/",
        "meaning": "Mình khỏe, cảm ơn bạn."
      }
    ]
  },
  {
    "id": "en-3-unit-2",
    "grade": 3,
    "category": "unit",
    "no": 2,
    "title": "Unit 2: Our names",
    "shortTitle": "Our names",
    "titleVi": "Tên của chúng mình",
    "titleIpa": "/ˈjuːnɪt tuː ˈaʊə neɪmz/",
    "words": [
      {
        "text": "name",
        "ipa": "/neɪm/",
        "meaning": "tên"
      },
      {
        "text": "old",
        "ipa": "/əʊld/",
        "meaning": "tuổi"
      },
      {
        "text": "seven",
        "ipa": "/ˈsevn/",
        "meaning": "số bảy"
      },
      {
        "text": "eight",
        "ipa": "/eɪt/",
        "meaning": "số tám"
      }
    ],
    "sentences": [
      {
        "text": "What's your name?",
        "ipa": "/wɒts jɔː neɪm/",
        "meaning": "Tên bạn là gì?"
      },
      {
        "text": "My name's Linh.",
        "ipa": "/maɪ neɪmz lɪn/",
        "meaning": "Tên mình là Linh."
      },
      {
        "text": "How old are you?",
        "ipa": "/haʊ əʊld ɑː juː/",
        "meaning": "Bạn bao nhiêu tuổi?"
      },
      {
        "text": "I'm eight years old.",
        "ipa": "/aɪm eɪt jɪəz əʊld/",
        "meaning": "Mình tám tuổi."
      }
    ]
  },
  {
    "id": "en-3-unit-3",
    "grade": 3,
    "category": "unit",
    "no": 3,
    "title": "Unit 3: Our friends",
    "shortTitle": "Our friends",
    "titleVi": "Bạn bè của chúng mình",
    "titleIpa": "/ˈjuːnɪt θriː ˈaʊə frendz/",
    "words": [
      {
        "text": "friend",
        "ipa": "/frend/",
        "meaning": "người bạn"
      },
      {
        "text": "teacher",
        "ipa": "/ˈtiːtʃə(r)/",
        "meaning": "giáo viên"
      },
      {
        "text": "this",
        "ipa": "/ðɪs/",
        "meaning": "đây"
      },
      {
        "text": "that",
        "ipa": "/ðæt/",
        "meaning": "kia"
      }
    ],
    "sentences": [
      {
        "text": "Who's this?",
        "ipa": "/huːz ðɪs/",
        "meaning": "Đây là ai?"
      },
      {
        "text": "It's Mary.",
        "ipa": "/ɪts ˈmeəri/",
        "meaning": "Đây là Mary."
      },
      {
        "text": "Is that Ben?",
        "ipa": "/ɪz ðæt ben/",
        "meaning": "Kia là Ben phải không?"
      },
      {
        "text": "Yes, it is.",
        "ipa": "/jes, ɪt ɪz/",
        "meaning": "Đúng vậy."
      }
    ]
  },
  {
    "id": "en-3-unit-4",
    "grade": 3,
    "category": "unit",
    "no": 4,
    "title": "Unit 4: Our bodies",
    "shortTitle": "Our bodies",
    "titleVi": "Cơ thể của chúng mình",
    "titleIpa": "/ˈjuːnɪt fɔː ˈaʊə ˈbɒdiz/",
    "words": [
      {
        "text": "eye",
        "ipa": "/aɪ/",
        "meaning": "mắt"
      },
      {
        "text": "ear",
        "ipa": "/ɪə(r)/",
        "meaning": "tai"
      },
      {
        "text": "face",
        "ipa": "/feɪs/",
        "meaning": "khuôn mặt"
      },
      {
        "text": "hand",
        "ipa": "/hænd/",
        "meaning": "bàn tay"
      },
      {
        "text": "mouth",
        "ipa": "/maʊθ/",
        "meaning": "miệng"
      },
      {
        "text": "nose",
        "ipa": "/nəʊz/",
        "meaning": "mũi"
      }
    ],
    "sentences": [
      {
        "text": "What's this?",
        "ipa": "/wɒts ðɪs/",
        "meaning": "Đây là cái gì?"
      },
      {
        "text": "It's a nose.",
        "ipa": "/ɪts ə nəʊz/",
        "meaning": "Đó là cái mũi."
      },
      {
        "text": "Touch your face.",
        "ipa": "/tʌtʃ jɔː feɪs/",
        "meaning": "Chạm vào mặt của bạn."
      },
      {
        "text": "Open your mouth.",
        "ipa": "/ˈəʊpən jɔː maʊθ/",
        "meaning": "Mở miệng ra."
      }
    ]
  },
  {
    "id": "en-3-unit-5",
    "grade": 3,
    "category": "unit",
    "no": 5,
    "title": "Unit 5: My hobbies",
    "shortTitle": "My hobbies",
    "titleVi": "Sở thích của mình",
    "titleIpa": "/ˈjuːnɪt faɪv maɪ ˈhɒbiz/",
    "words": [
      {
        "text": "dancing",
        "ipa": "/ˈdɑːnsɪŋ/",
        "meaning": "nhảy múa"
      },
      {
        "text": "drawing",
        "ipa": "/ˈdrɔːɪŋ/",
        "meaning": "vẽ"
      },
      {
        "text": "painting",
        "ipa": "/ˈpeɪntɪŋ/",
        "meaning": "tô màu"
      },
      {
        "text": "running",
        "ipa": "/ˈrʌnɪŋ/",
        "meaning": "chạy"
      },
      {
        "text": "singing",
        "ipa": "/ˈsɪŋɪŋ/",
        "meaning": "hát"
      },
      {
        "text": "swimming",
        "ipa": "/ˈswɪmɪŋ/",
        "meaning": "bơi"
      }
    ],
    "sentences": [
      {
        "text": "What's your hobby?",
        "ipa": "/wɒts jɔː ˈhɒbi/",
        "meaning": "Sở thích của bạn là gì?"
      },
      {
        "text": "It's singing.",
        "ipa": "/ɪts ˈsɪŋɪŋ/",
        "meaning": "Đó là hát."
      },
      {
        "text": "I like drawing.",
        "ipa": "/aɪ laɪk ˈdrɔːɪŋ/",
        "meaning": "Mình thích vẽ."
      }
    ]
  },
  {
    "id": "en-3-unit-6",
    "grade": 3,
    "category": "unit",
    "no": 6,
    "title": "Unit 6: Our school",
    "shortTitle": "Our school",
    "titleVi": "Trường của chúng mình",
    "titleIpa": "/ˈjuːnɪt sɪks ˈaʊə skuːl/",
    "words": [
      {
        "text": "school",
        "ipa": "/skuːl/",
        "meaning": "trường học"
      },
      {
        "text": "classroom",
        "ipa": "/ˈklɑːsruːm/",
        "meaning": "lớp học"
      },
      {
        "text": "library",
        "ipa": "/ˈlaɪbrəri/",
        "meaning": "thư viện"
      },
      {
        "text": "gym",
        "ipa": "/dʒɪm/",
        "meaning": "phòng thể dục"
      },
      {
        "text": "playground",
        "ipa": "/ˈpleɪɡraʊnd/",
        "meaning": "sân chơi"
      }
    ],
    "sentences": [
      {
        "text": "Is this our classroom?",
        "ipa": "/ɪz ðɪs ˈaʊə ˈklɑːsruːm/",
        "meaning": "Đây có phải lớp học của chúng mình không?"
      },
      {
        "text": "Yes, it is.",
        "ipa": "/jes, ɪt ɪz/",
        "meaning": "Đúng vậy."
      },
      {
        "text": "Let's go to the library.",
        "ipa": "/lets ɡəʊ tə ðə ˈlaɪbrəri/",
        "meaning": "Chúng mình cùng đi thư viện nhé."
      }
    ]
  },
  {
    "id": "en-3-unit-7",
    "grade": 3,
    "category": "unit",
    "no": 7,
    "title": "Unit 7: Classroom instructions",
    "shortTitle": "Classroom instructions",
    "titleVi": "Hiệu lệnh trong lớp học",
    "titleIpa": "/ˈjuːnɪt ˈsevn ˈklɑːsruːm ɪnˈstrʌkʃnz/",
    "words": [
      {
        "text": "stand up",
        "ipa": "/stænd ʌp/",
        "meaning": "đứng lên"
      },
      {
        "text": "sit down",
        "ipa": "/sɪt daʊn/",
        "meaning": "ngồi xuống"
      },
      {
        "text": "open",
        "ipa": "/ˈəʊpən/",
        "meaning": "mở"
      },
      {
        "text": "close",
        "ipa": "/kləʊz/",
        "meaning": "đóng"
      },
      {
        "text": "book",
        "ipa": "/bʊk/",
        "meaning": "quyển sách"
      }
    ],
    "sentences": [
      {
        "text": "Stand up, please.",
        "ipa": "/stænd ʌp, pliːz/",
        "meaning": "Mời đứng lên."
      },
      {
        "text": "Open your book, please.",
        "ipa": "/ˈəʊpən jɔː bʊk, pliːz/",
        "meaning": "Mở sách ra nào."
      },
      {
        "text": "May I come in?",
        "ipa": "/meɪ aɪ kʌm ɪn/",
        "meaning": "Em có thể vào lớp không ạ?"
      },
      {
        "text": "Yes, you can.",
        "ipa": "/jes, juː kæn/",
        "meaning": "Có, em vào đi."
      }
    ]
  },
  {
    "id": "en-3-unit-8",
    "grade": 3,
    "category": "unit",
    "no": 8,
    "title": "Unit 8: My school things",
    "shortTitle": "My school things",
    "titleVi": "Đồ dùng học tập của mình",
    "titleIpa": "/ˈjuːnɪt eɪt maɪ skuːl θɪŋz/",
    "words": [
      {
        "text": "pen",
        "ipa": "/pen/",
        "meaning": "bút mực"
      },
      {
        "text": "pencil",
        "ipa": "/ˈpensl/",
        "meaning": "bút chì"
      },
      {
        "text": "ruler",
        "ipa": "/ˈruːlə(r)/",
        "meaning": "thước kẻ"
      },
      {
        "text": "eraser",
        "ipa": "/ɪˈreɪzə(r)/",
        "meaning": "cục tẩy"
      },
      {
        "text": "pencil case",
        "ipa": "/ˈpensl keɪs/",
        "meaning": "hộp bút"
      },
      {
        "text": "school bag",
        "ipa": "/ˈskuːl bæɡ/",
        "meaning": "cặp sách"
      }
    ],
    "sentences": [
      {
        "text": "I have a pencil.",
        "ipa": "/aɪ hæv ə ˈpensl/",
        "meaning": "Mình có một cái bút chì."
      },
      {
        "text": "Do you have a ruler?",
        "ipa": "/duː juː hæv ə ˈruːlə/",
        "meaning": "Bạn có thước kẻ không?"
      },
      {
        "text": "Yes, I do.",
        "ipa": "/jes, aɪ duː/",
        "meaning": "Có, mình có."
      }
    ]
  },
  {
    "id": "en-3-unit-9",
    "grade": 3,
    "category": "unit",
    "no": 9,
    "title": "Unit 9: Colours",
    "shortTitle": "Colours",
    "titleVi": "Màu sắc",
    "titleIpa": "/ˈjuːnɪt naɪn ˈkʌləz/",
    "words": [
      {
        "text": "red",
        "ipa": "/red/",
        "meaning": "màu đỏ"
      },
      {
        "text": "blue",
        "ipa": "/bluː/",
        "meaning": "màu xanh dương"
      },
      {
        "text": "green",
        "ipa": "/ɡriːn/",
        "meaning": "màu xanh lá"
      },
      {
        "text": "yellow",
        "ipa": "/ˈjeləʊ/",
        "meaning": "màu vàng"
      },
      {
        "text": "black",
        "ipa": "/blæk/",
        "meaning": "màu đen"
      },
      {
        "text": "white",
        "ipa": "/waɪt/",
        "meaning": "màu trắng"
      }
    ],
    "sentences": [
      {
        "text": "What colour is it?",
        "ipa": "/wɒt ˈkʌlər ɪz ɪt/",
        "meaning": "Nó màu gì?"
      },
      {
        "text": "It's blue.",
        "ipa": "/ɪts bluː/",
        "meaning": "Nó màu xanh dương."
      },
      {
        "text": "My pen is red.",
        "ipa": "/maɪ pen ɪz red/",
        "meaning": "Bút của mình màu đỏ."
      }
    ]
  },
  {
    "id": "en-3-unit-10",
    "grade": 3,
    "category": "unit",
    "no": 10,
    "title": "Unit 10: Break time activities",
    "shortTitle": "Break time activities",
    "titleVi": "Hoạt động giờ ra chơi",
    "titleIpa": "/ˈjuːnɪt ten breɪk taɪm ækˈtɪvətiz/",
    "words": [
      {
        "text": "break time",
        "ipa": "/ˈbreɪk taɪm/",
        "meaning": "giờ ra chơi"
      },
      {
        "text": "football",
        "ipa": "/ˈfʊtbɔːl/",
        "meaning": "bóng đá"
      },
      {
        "text": "basketball",
        "ipa": "/ˈbɑːskɪtbɔːl/",
        "meaning": "bóng rổ"
      },
      {
        "text": "chess",
        "ipa": "/tʃes/",
        "meaning": "cờ vua"
      },
      {
        "text": "badminton",
        "ipa": "/ˈbædmɪntən/",
        "meaning": "cầu lông"
      }
    ],
    "sentences": [
      {
        "text": "What do you do at break time?",
        "ipa": "/wɒt duː juː duː ət ˈbreɪk taɪm/",
        "meaning": "Bạn làm gì vào giờ ra chơi?"
      },
      {
        "text": "I play chess.",
        "ipa": "/aɪ pleɪ tʃes/",
        "meaning": "Mình chơi cờ vua."
      },
      {
        "text": "Let's play football.",
        "ipa": "/lets pleɪ ˈfʊtbɔːl/",
        "meaning": "Chúng mình cùng chơi bóng đá nhé."
      }
    ]
  },
  {
    "id": "en-3-unit-11",
    "grade": 3,
    "category": "unit",
    "no": 11,
    "title": "Unit 11: My family",
    "shortTitle": "My family",
    "titleVi": "Gia đình của mình",
    "titleIpa": "/ˈjuːnɪt ɪˈlevn maɪ ˈfæməli/",
    "words": [
      {
        "text": "father",
        "ipa": "/ˈfɑːðə(r)/",
        "meaning": "bố"
      },
      {
        "text": "mother",
        "ipa": "/ˈmʌðə(r)/",
        "meaning": "mẹ"
      },
      {
        "text": "brother",
        "ipa": "/ˈbrʌðə(r)/",
        "meaning": "anh / em trai"
      },
      {
        "text": "sister",
        "ipa": "/ˈsɪstə(r)/",
        "meaning": "chị / em gái"
      },
      {
        "text": "grandfather",
        "ipa": "/ˈɡrænfɑːðə(r)/",
        "meaning": "ông"
      },
      {
        "text": "grandmother",
        "ipa": "/ˈɡrænmʌðə(r)/",
        "meaning": "bà"
      }
    ],
    "sentences": [
      {
        "text": "Who's that?",
        "ipa": "/huːz ðæt/",
        "meaning": "Kia là ai?"
      },
      {
        "text": "It's my mother.",
        "ipa": "/ɪts maɪ ˈmʌðə/",
        "meaning": "Đó là mẹ mình."
      },
      {
        "text": "How old is your brother?",
        "ipa": "/haʊ əʊld ɪz jɔː ˈbrʌðə/",
        "meaning": "Anh trai bạn bao nhiêu tuổi?"
      },
      {
        "text": "He's ten.",
        "ipa": "/hiːz ten/",
        "meaning": "Anh ấy mười tuổi."
      }
    ]
  },
  {
    "id": "en-3-unit-12",
    "grade": 3,
    "category": "unit",
    "no": 12,
    "title": "Unit 12: Jobs",
    "shortTitle": "Jobs",
    "titleVi": "Nghề nghiệp",
    "titleIpa": "/ˈjuːnɪt twelv dʒɒbz/",
    "words": [
      {
        "text": "doctor",
        "ipa": "/ˈdɒktə(r)/",
        "meaning": "bác sĩ"
      },
      {
        "text": "nurse",
        "ipa": "/nɜːs/",
        "meaning": "y tá"
      },
      {
        "text": "teacher",
        "ipa": "/ˈtiːtʃə(r)/",
        "meaning": "giáo viên"
      },
      {
        "text": "farmer",
        "ipa": "/ˈfɑːmə(r)/",
        "meaning": "nông dân"
      },
      {
        "text": "driver",
        "ipa": "/ˈdraɪvə(r)/",
        "meaning": "tài xế"
      },
      {
        "text": "worker",
        "ipa": "/ˈwɜːkə(r)/",
        "meaning": "công nhân"
      }
    ],
    "sentences": [
      {
        "text": "What's his job?",
        "ipa": "/wɒts hɪz dʒɒb/",
        "meaning": "Nghề của ông ấy là gì?"
      },
      {
        "text": "He's a doctor.",
        "ipa": "/hiːz ə ˈdɒktə/",
        "meaning": "Ông ấy là bác sĩ."
      },
      {
        "text": "My mother is a teacher.",
        "ipa": "/maɪ ˈmʌðər ɪz ə ˈtiːtʃə/",
        "meaning": "Mẹ mình là giáo viên."
      }
    ]
  },
  {
    "id": "en-3-unit-13",
    "grade": 3,
    "category": "unit",
    "no": 13,
    "title": "Unit 13: My house",
    "shortTitle": "My house",
    "titleVi": "Ngôi nhà của mình",
    "titleIpa": "/ˈjuːnɪt ˌθɜːˈtiːn maɪ haʊs/",
    "words": [
      {
        "text": "living room",
        "ipa": "/ˈlɪvɪŋ ruːm/",
        "meaning": "phòng khách"
      },
      {
        "text": "kitchen",
        "ipa": "/ˈkɪtʃɪn/",
        "meaning": "nhà bếp"
      },
      {
        "text": "bedroom",
        "ipa": "/ˈbedruːm/",
        "meaning": "phòng ngủ"
      },
      {
        "text": "bathroom",
        "ipa": "/ˈbɑːθruːm/",
        "meaning": "phòng tắm"
      },
      {
        "text": "garden",
        "ipa": "/ˈɡɑːdn/",
        "meaning": "khu vườn"
      }
    ],
    "sentences": [
      {
        "text": "Where's your mother?",
        "ipa": "/weəz jɔː ˈmʌðə/",
        "meaning": "Mẹ bạn ở đâu?"
      },
      {
        "text": "She's in the kitchen.",
        "ipa": "/ʃiːz ɪn ðə ˈkɪtʃɪn/",
        "meaning": "Mẹ ở trong bếp."
      },
      {
        "text": "This is my bedroom.",
        "ipa": "/ðɪs ɪz maɪ ˈbedruːm/",
        "meaning": "Đây là phòng ngủ của mình."
      }
    ]
  },
  {
    "id": "en-3-unit-14",
    "grade": 3,
    "category": "unit",
    "no": 14,
    "title": "Unit 14: My bedroom",
    "shortTitle": "My bedroom",
    "titleVi": "Phòng ngủ của mình",
    "titleIpa": "/ˈjuːnɪt ˌfɔːˈtiːn maɪ ˈbedruːm/",
    "words": [
      {
        "text": "bed",
        "ipa": "/bed/",
        "meaning": "cái giường"
      },
      {
        "text": "chair",
        "ipa": "/tʃeə(r)/",
        "meaning": "cái ghế"
      },
      {
        "text": "desk",
        "ipa": "/desk/",
        "meaning": "bàn học"
      },
      {
        "text": "door",
        "ipa": "/dɔː(r)/",
        "meaning": "cửa ra vào"
      },
      {
        "text": "window",
        "ipa": "/ˈwɪndəʊ/",
        "meaning": "cửa sổ"
      },
      {
        "text": "lamp",
        "ipa": "/læmp/",
        "meaning": "cái đèn"
      }
    ],
    "sentences": [
      {
        "text": "There's a bed in my room.",
        "ipa": "/ðeəz ə bed ɪn maɪ ruːm/",
        "meaning": "Có một cái giường trong phòng mình."
      },
      {
        "text": "There are two chairs.",
        "ipa": "/ðeər ɑː tuː tʃeəz/",
        "meaning": "Có hai cái ghế."
      },
      {
        "text": "The desk is big.",
        "ipa": "/ðə desk ɪz bɪɡ/",
        "meaning": "Cái bàn học thì to."
      }
    ]
  },
  {
    "id": "en-3-unit-15",
    "grade": 3,
    "category": "unit",
    "no": 15,
    "title": "Unit 15: At the dining table",
    "shortTitle": "At the dining table",
    "titleVi": "Ở bàn ăn",
    "titleIpa": "/ˈjuːnɪt ˌfɪfˈtiːn ət ðə ˈdaɪnɪŋ ˈteɪbl/",
    "words": [
      {
        "text": "rice",
        "ipa": "/raɪs/",
        "meaning": "cơm"
      },
      {
        "text": "bread",
        "ipa": "/bred/",
        "meaning": "bánh mì"
      },
      {
        "text": "meat",
        "ipa": "/miːt/",
        "meaning": "thịt"
      },
      {
        "text": "fish",
        "ipa": "/fɪʃ/",
        "meaning": "cá"
      },
      {
        "text": "egg",
        "ipa": "/eɡ/",
        "meaning": "quả trứng"
      },
      {
        "text": "water",
        "ipa": "/ˈwɔːtə(r)/",
        "meaning": "nước"
      }
    ],
    "sentences": [
      {
        "text": "What would you like to eat?",
        "ipa": "/wɒt wʊd juː laɪk tʊ iːt/",
        "meaning": "Bạn muốn ăn gì?"
      },
      {
        "text": "I'd like some rice.",
        "ipa": "/aɪd laɪk səm raɪs/",
        "meaning": "Mình muốn ăn cơm."
      },
      {
        "text": "Would you like some water?",
        "ipa": "/wʊd juː laɪk səm ˈwɔːtə/",
        "meaning": "Bạn có muốn uống nước không?"
      },
      {
        "text": "Yes, please.",
        "ipa": "/jes, pliːz/",
        "meaning": "Vâng, cảm ơn."
      }
    ]
  },
  {
    "id": "en-3-unit-16",
    "grade": 3,
    "category": "unit",
    "no": 16,
    "title": "Unit 16: My pets",
    "shortTitle": "My pets",
    "titleVi": "Thú cưng của mình",
    "titleIpa": "/ˈjuːnɪt ˌsɪksˈtiːn maɪ pets/",
    "words": [
      {
        "text": "cat",
        "ipa": "/kæt/",
        "meaning": "con mèo"
      },
      {
        "text": "dog",
        "ipa": "/dɒɡ/",
        "meaning": "con chó"
      },
      {
        "text": "rabbit",
        "ipa": "/ˈræbɪt/",
        "meaning": "con thỏ"
      },
      {
        "text": "parrot",
        "ipa": "/ˈpærət/",
        "meaning": "con vẹt"
      },
      {
        "text": "goldfish",
        "ipa": "/ˈɡəʊldfɪʃ/",
        "meaning": "cá vàng"
      }
    ],
    "sentences": [
      {
        "text": "Do you have any pets?",
        "ipa": "/duː juː hæv ˈeni pets/",
        "meaning": "Bạn có thú cưng không?"
      },
      {
        "text": "Yes, I have a dog.",
        "ipa": "/jes, aɪ hæv ə dɒɡ/",
        "meaning": "Có, mình có một con chó."
      },
      {
        "text": "I have two cats.",
        "ipa": "/aɪ hæv tuː kæts/",
        "meaning": "Mình có hai con mèo."
      }
    ]
  },
  {
    "id": "en-3-unit-17",
    "grade": 3,
    "category": "unit",
    "no": 17,
    "title": "Unit 17: Our toys",
    "shortTitle": "Our toys",
    "titleVi": "Đồ chơi của chúng mình",
    "titleIpa": "/ˈjuːnɪt ˌsevnˈtiːn ˈaʊə tɔɪz/",
    "words": [
      {
        "text": "doll",
        "ipa": "/dɒl/",
        "meaning": "búp bê"
      },
      {
        "text": "ball",
        "ipa": "/bɔːl/",
        "meaning": "quả bóng"
      },
      {
        "text": "car",
        "ipa": "/kɑː(r)/",
        "meaning": "ô tô"
      },
      {
        "text": "kite",
        "ipa": "/kaɪt/",
        "meaning": "con diều"
      },
      {
        "text": "robot",
        "ipa": "/ˈrəʊbɒt/",
        "meaning": "người máy"
      },
      {
        "text": "teddy bear",
        "ipa": "/ˈtedi beə(r)/",
        "meaning": "gấu bông"
      }
    ],
    "sentences": [
      {
        "text": "What toys do you like?",
        "ipa": "/wɒt tɔɪz duː juː laɪk/",
        "meaning": "Bạn thích đồ chơi gì?"
      },
      {
        "text": "I like robots.",
        "ipa": "/aɪ laɪk ˈrəʊbɒts/",
        "meaning": "Mình thích người máy."
      },
      {
        "text": "She has a doll.",
        "ipa": "/ʃiː hæz ə dɒl/",
        "meaning": "Bạn ấy có một con búp bê."
      }
    ]
  },
  {
    "id": "en-3-unit-18",
    "grade": 3,
    "category": "unit",
    "no": 18,
    "title": "Unit 18: Playing and doing",
    "shortTitle": "Playing and doing",
    "titleVi": "Đang chơi và đang làm",
    "titleIpa": "/ˈjuːnɪt ˌeɪˈtiːn ˈpleɪɪŋ ənd ˈduːɪŋ/",
    "words": [
      {
        "text": "reading",
        "ipa": "/ˈriːdɪŋ/",
        "meaning": "đang đọc"
      },
      {
        "text": "writing",
        "ipa": "/ˈraɪtɪŋ/",
        "meaning": "đang viết"
      },
      {
        "text": "listening",
        "ipa": "/ˈlɪsənɪŋ/",
        "meaning": "đang nghe"
      },
      {
        "text": "cooking",
        "ipa": "/ˈkʊkɪŋ/",
        "meaning": "đang nấu ăn"
      },
      {
        "text": "watching TV",
        "ipa": "/ˈwɒtʃɪŋ ˌtiːˈviː/",
        "meaning": "đang xem tivi"
      }
    ],
    "sentences": [
      {
        "text": "What are you doing?",
        "ipa": "/wɒt ɑː juː ˈduːɪŋ/",
        "meaning": "Bạn đang làm gì?"
      },
      {
        "text": "I'm reading a book.",
        "ipa": "/aɪm ˈriːdɪŋ ə bʊk/",
        "meaning": "Mình đang đọc sách."
      },
      {
        "text": "He's watching TV.",
        "ipa": "/hiːz ˈwɒtʃɪŋ ˌtiːˈviː/",
        "meaning": "Cậu ấy đang xem tivi."
      }
    ]
  },
  {
    "id": "en-3-unit-19",
    "grade": 3,
    "category": "unit",
    "no": 19,
    "title": "Unit 19: Outdoor activities",
    "shortTitle": "Outdoor activities",
    "titleVi": "Hoạt động ngoài trời",
    "titleIpa": "/ˈjuːnɪt ˌnaɪnˈtiːn ˈaʊtdɔː ækˈtɪvətiz/",
    "words": [
      {
        "text": "cycling",
        "ipa": "/ˈsaɪklɪŋ/",
        "meaning": "đạp xe"
      },
      {
        "text": "skating",
        "ipa": "/ˈskeɪtɪŋ/",
        "meaning": "trượt patin"
      },
      {
        "text": "flying a kite",
        "ipa": "/ˈflaɪɪŋ ə kaɪt/",
        "meaning": "thả diều"
      },
      {
        "text": "skipping",
        "ipa": "/ˈskɪpɪŋ/",
        "meaning": "nhảy dây"
      },
      {
        "text": "walking",
        "ipa": "/ˈwɔːkɪŋ/",
        "meaning": "đi bộ"
      }
    ],
    "sentences": [
      {
        "text": "What are they doing?",
        "ipa": "/wɒt ɑː ðeɪ ˈduːɪŋ/",
        "meaning": "Họ đang làm gì?"
      },
      {
        "text": "They're flying a kite.",
        "ipa": "/ðeə ˈflaɪɪŋ ə kaɪt/",
        "meaning": "Họ đang thả diều."
      },
      {
        "text": "She's skipping in the park.",
        "ipa": "/ʃiːz ˈskɪpɪŋ ɪn ðə pɑːk/",
        "meaning": "Bạn ấy đang nhảy dây trong công viên."
      }
    ]
  },
  {
    "id": "en-3-unit-20",
    "grade": 3,
    "category": "unit",
    "no": 20,
    "title": "Unit 20: At the zoo",
    "shortTitle": "At the zoo",
    "titleVi": "Ở sở thú",
    "titleIpa": "/ˈjuːnɪt ˈtwenti ət ðə zuː/",
    "words": [
      {
        "text": "elephant",
        "ipa": "/ˈelɪfənt/",
        "meaning": "con voi"
      },
      {
        "text": "monkey",
        "ipa": "/ˈmʌŋki/",
        "meaning": "con khỉ"
      },
      {
        "text": "tiger",
        "ipa": "/ˈtaɪɡə(r)/",
        "meaning": "con hổ"
      },
      {
        "text": "bear",
        "ipa": "/beə(r)/",
        "meaning": "con gấu"
      },
      {
        "text": "giraffe",
        "ipa": "/dʒəˈrɑːf/",
        "meaning": "hươu cao cổ"
      },
      {
        "text": "zebra",
        "ipa": "/ˈzebrə/",
        "meaning": "ngựa vằn"
      }
    ],
    "sentences": [
      {
        "text": "What can you see?",
        "ipa": "/wɒt kæn juː siː/",
        "meaning": "Bạn nhìn thấy gì?"
      },
      {
        "text": "I can see a monkey.",
        "ipa": "/aɪ kæn siː ə ˈmʌŋki/",
        "meaning": "Mình nhìn thấy một con khỉ."
      },
      {
        "text": "The elephant is big.",
        "ipa": "/ði ˈelɪfənt ɪz bɪɡ/",
        "meaning": "Con voi thì to."
      }
    ]
  },
  {
    "id": "en-3-grammar-1",
    "grade": 3,
    "category": "grammar",
    "no": 1,
    "title": "am / is / are",
    "shortTitle": "am / is / are",
    "titleVi": "Động từ to be",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I + am (I'm).",
      "He / She / It + is (he's, she's, it's).",
      "You / We / They + are."
    ],
    "concept": [
      "\"am\", \"is\", \"are\" là động từ \"to be\", có nghĩa là \"là\", \"thì\", \"ở\".",
      "I đi với am; he / she / it đi với is; you / we / they đi với are."
    ],
    "examples": [
      {
        "text": "I am Mai.",
        "ipa": "/aɪ æm maɪ/",
        "meaning": "Mình là Mai."
      },
      {
        "text": "She is my friend.",
        "ipa": "/ʃiː ɪz maɪ frend/",
        "meaning": "Bạn ấy là bạn của mình."
      },
      {
        "text": "They are eight years old.",
        "ipa": "/ðeɪ ɑːr eɪt jɪəz əʊld/",
        "meaning": "Họ tám tuổi."
      },
      {
        "text": "It is a pen.",
        "ipa": "/ɪt ɪz ə pen/",
        "meaning": "Đó là cái bút."
      }
    ]
  },
  {
    "id": "en-3-grammar-2",
    "grade": 3,
    "category": "grammar",
    "no": 2,
    "title": "this / that",
    "shortTitle": "this / that",
    "titleVi": "Cái này / cái kia",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "this = cái này (ở gần).",
      "that = cái kia (ở xa)."
    ],
    "concept": [
      "\"this\" dùng để chỉ thứ ở gần mình, \"that\" dùng để chỉ thứ ở xa mình."
    ],
    "examples": [
      {
        "text": "This is my school.",
        "ipa": "/ðɪs ɪz maɪ skuːl/",
        "meaning": "Đây là trường của mình."
      },
      {
        "text": "That is my teacher.",
        "ipa": "/ðæt ɪz maɪ ˈtiːtʃə/",
        "meaning": "Kia là cô giáo của mình."
      },
      {
        "text": "Is this your bag?",
        "ipa": "/ɪz ðɪs jɔː bæɡ/",
        "meaning": "Đây có phải cặp của bạn không?"
      },
      {
        "text": "Yes, it is.",
        "ipa": "/jes, ɪt ɪz/",
        "meaning": "Đúng vậy."
      }
    ]
  },
  {
    "id": "en-3-grammar-3",
    "grade": 3,
    "category": "grammar",
    "no": 3,
    "title": "have / has",
    "shortTitle": "have / has",
    "titleVi": "Có",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I / You / We / They + have.",
      "He / She / It + has."
    ],
    "concept": [
      "\"have\" và \"has\" có nghĩa là \"có\", dùng để nói ai đó sở hữu thứ gì.",
      "he / she / it dùng \"has\"; các trường hợp còn lại dùng \"have\"."
    ],
    "examples": [
      {
        "text": "I have a ruler.",
        "ipa": "/aɪ hæv ə ˈruːlə/",
        "meaning": "Mình có một cái thước."
      },
      {
        "text": "She has a doll.",
        "ipa": "/ʃiː hæz ə dɒl/",
        "meaning": "Bạn ấy có một con búp bê."
      },
      {
        "text": "Do you have a pencil?",
        "ipa": "/duː juː hæv ə ˈpensl/",
        "meaning": "Bạn có bút chì không?"
      },
      {
        "text": "Yes, I do.",
        "ipa": "/jes, aɪ duː/",
        "meaning": "Có, mình có."
      }
    ]
  },
  {
    "id": "en-3-grammar-4",
    "grade": 3,
    "category": "grammar",
    "no": 4,
    "title": "Classroom instructions",
    "shortTitle": "Classroom instructions",
    "titleVi": "Câu mệnh lệnh",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Động từ đứng đầu câu: Stand up! Sit down!",
      "Thêm please cho lịch sự."
    ],
    "concept": [
      "Câu mệnh lệnh dùng để nhờ hoặc yêu cầu ai đó làm một việc.",
      "Câu bắt đầu ngay bằng động từ chỉ việc cần làm, không cần chủ ngữ."
    ],
    "examples": [
      {
        "text": "Stand up, please.",
        "ipa": "/stænd ʌp, pliːz/",
        "meaning": "Mời đứng lên."
      },
      {
        "text": "Sit down, please.",
        "ipa": "/sɪt daʊn, pliːz/",
        "meaning": "Mời ngồi xuống."
      },
      {
        "text": "Open your book.",
        "ipa": "/ˈəʊpən jɔː bʊk/",
        "meaning": "Mở sách ra."
      },
      {
        "text": "Close your book.",
        "ipa": "/kləʊz jɔː bʊk/",
        "meaning": "Gấp sách lại."
      }
    ]
  },
  {
    "id": "en-3-grammar-5",
    "grade": 3,
    "category": "grammar",
    "no": 5,
    "title": "Plural nouns",
    "shortTitle": "Plural nouns",
    "titleVi": "Danh từ số nhiều",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Thêm s: a cat → two cats.",
      "There are + số + danh từ số nhiều."
    ],
    "concept": [
      "Danh từ số nhiều chỉ từ hai đồ vật, con vật trở lên.",
      "Thường chỉ cần thêm \"s\" vào cuối danh từ: one cat -> two cats."
    ],
    "examples": [
      {
        "text": "I have two cats.",
        "ipa": "/aɪ hæv tuː kæts/",
        "meaning": "Mình có hai con mèo."
      },
      {
        "text": "There are three chairs.",
        "ipa": "/ðeər ɑː θriː tʃeəz/",
        "meaning": "Có ba cái ghế."
      },
      {
        "text": "I can see four birds.",
        "ipa": "/aɪ kæn siː fɔː bɜːdz/",
        "meaning": "Mình nhìn thấy bốn con chim."
      }
    ]
  },
  {
    "id": "en-3-grammar-6",
    "grade": 3,
    "category": "grammar",
    "no": 6,
    "title": "Present continuous",
    "shortTitle": "Present continuous",
    "titleVi": "Thì hiện tại tiếp diễn",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "S + am / is / are + V-ing: đang làm gì.",
      "What are you doing? = Bạn đang làm gì?"
    ],
    "concept": [
      "Thì hiện tại tiếp diễn dùng để nói về việc đang xảy ra ngay lúc nói.",
      "Động từ thêm đuôi \"-ing\" và đi cùng am / is / are."
    ],
    "examples": [
      {
        "text": "What are you doing?",
        "ipa": "/wɒt ɑː juː ˈduːɪŋ/",
        "meaning": "Bạn đang làm gì?"
      },
      {
        "text": "I'm reading a book.",
        "ipa": "/aɪm ˈriːdɪŋ ə bʊk/",
        "meaning": "Mình đang đọc sách."
      },
      {
        "text": "She is singing.",
        "ipa": "/ʃiː ɪz ˈsɪŋɪŋ/",
        "meaning": "Bạn ấy đang hát."
      },
      {
        "text": "They are playing football.",
        "ipa": "/ðeɪ ɑː ˈpleɪɪŋ ˈfʊtbɔːl/",
        "meaning": "Họ đang chơi bóng đá."
      }
    ]
  },
  {
    "id": "en-3-grammar-7",
    "grade": 3,
    "category": "grammar",
    "no": 7,
    "title": "What's your name?",
    "shortTitle": "What's your name?",
    "titleVi": "Hỏi tên",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's your name?",
      "Trả lời: My name's ... / I'm ...",
      "How do you spell your name? = Tên bạn đánh vần thế nào?"
    ],
    "concept": [
      "Dùng \"What's your name?\" để hỏi tên người khác khi mới làm quen."
    ],
    "examples": [
      {
        "text": "What's your name?",
        "ipa": "/wɒts jɔː neɪm/",
        "meaning": "Bạn tên là gì?"
      },
      {
        "text": "My name's Nam.",
        "ipa": "/maɪ neɪmz næm/",
        "meaning": "Mình tên là Nam."
      },
      {
        "text": "How do you spell your name?",
        "ipa": "/haʊ duː juː spel jɔː neɪm/",
        "meaning": "Tên bạn đánh vần thế nào?"
      },
      {
        "text": "N-A-M.",
        "ipa": "/en eɪ em/",
        "meaning": "N-A-M."
      }
    ]
  },
  {
    "id": "en-3-grammar-8",
    "grade": 3,
    "category": "grammar",
    "no": 8,
    "title": "How are you?",
    "shortTitle": "How are you?",
    "titleVi": "Hỏi thăm sức khỏe",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: How are you?",
      "Trả lời: I'm fine, thank you. / Fine, thanks."
    ],
    "concept": [
      "Dùng \"How are you?\" để hỏi thăm sức khỏe của ai đó khi gặp nhau."
    ],
    "examples": [
      {
        "text": "How are you?",
        "ipa": "/haʊ ɑː juː/",
        "meaning": "Bạn có khỏe không?"
      },
      {
        "text": "I'm fine, thank you.",
        "ipa": "/aɪm faɪn, θæŋk juː/",
        "meaning": "Mình khỏe, cảm ơn bạn."
      },
      {
        "text": "Nice to meet you.",
        "ipa": "/naɪs tə miːt juː/",
        "meaning": "Rất vui được gặp bạn."
      }
    ]
  },
  {
    "id": "en-3-grammar-9",
    "grade": 3,
    "category": "grammar",
    "no": 9,
    "title": "How old are you?",
    "shortTitle": "How old are you?",
    "titleVi": "Hỏi tuổi",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: How old are you?",
      "Trả lời: I'm + số tuổi + years old."
    ],
    "concept": [
      "Dùng \"How old ...?\" để hỏi tuổi; trả lời bằng số tuổi + \"years old\"."
    ],
    "examples": [
      {
        "text": "How old are you?",
        "ipa": "/haʊ əʊld ɑː juː/",
        "meaning": "Bạn bao nhiêu tuổi?"
      },
      {
        "text": "I'm eight years old.",
        "ipa": "/aɪm eɪt jɪəz əʊld/",
        "meaning": "Mình tám tuổi."
      },
      {
        "text": "How old is she?",
        "ipa": "/haʊ əʊld ɪz ʃiː/",
        "meaning": "Bạn ấy bao nhiêu tuổi?"
      },
      {
        "text": "She's nine.",
        "ipa": "/ʃiːz naɪn/",
        "meaning": "Bạn ấy chín tuổi."
      }
    ]
  },
  {
    "id": "en-3-grammar-10",
    "grade": 3,
    "category": "grammar",
    "no": 10,
    "title": "Who's this?",
    "shortTitle": "Who's this?",
    "titleVi": "Đây là ai?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: Who's this / that?",
      "Trả lời: It's + tên / He's my ... / She's my ..."
    ],
    "concept": [
      "Dùng \"Who's this / that?\" để hỏi người ở gần (this) hoặc ở xa (that) là ai."
    ],
    "examples": [
      {
        "text": "Who's this?",
        "ipa": "/huːz ðɪs/",
        "meaning": "Đây là ai?"
      },
      {
        "text": "It's my friend Lucy.",
        "ipa": "/ɪts maɪ frend ˈluːsi/",
        "meaning": "Đó là bạn Lucy của mình."
      },
      {
        "text": "He's my brother.",
        "ipa": "/hiːz maɪ ˈbrʌðə/",
        "meaning": "Đó là anh trai của mình."
      }
    ]
  },
  {
    "id": "en-3-grammar-11",
    "grade": 3,
    "category": "grammar",
    "no": 11,
    "title": "I like + V-ing",
    "shortTitle": "I like + V-ing",
    "titleVi": "Sở thích",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's your hobby?",
      "Trả lời: I like + động từ thêm -ing."
    ],
    "concept": [
      "Sau \"like\" dùng động từ thêm \"-ing\" để nói về sở thích: swim -> swimming."
    ],
    "examples": [
      {
        "text": "What's your hobby?",
        "ipa": "/wɒts jɔː ˈhɒbi/",
        "meaning": "Sở thích của bạn là gì?"
      },
      {
        "text": "I like singing.",
        "ipa": "/aɪ laɪk ˈsɪŋɪŋ/",
        "meaning": "Mình thích hát."
      },
      {
        "text": "I like swimming.",
        "ipa": "/aɪ laɪk ˈswɪmɪŋ/",
        "meaning": "Mình thích bơi lội."
      }
    ]
  },
  {
    "id": "en-3-grammar-12",
    "grade": 3,
    "category": "grammar",
    "no": 12,
    "title": "May I ...?",
    "shortTitle": "May I ...?",
    "titleVi": "Xin phép",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "May I + động từ ...? = Em có thể ... được không ạ?",
      "Trả lời: Yes, you can. / No, you can't."
    ],
    "concept": [
      "Dùng \"May I ...?\" để xin phép thầy cô, người lớn một cách lễ phép."
    ],
    "examples": [
      {
        "text": "May I come in?",
        "ipa": "/meɪ aɪ kʌm ɪn/",
        "meaning": "Em vào lớp được không ạ?"
      },
      {
        "text": "Yes, you can.",
        "ipa": "/jes, juː kæn/",
        "meaning": "Được, em vào đi."
      },
      {
        "text": "May I go out?",
        "ipa": "/meɪ aɪ ɡəʊ aʊt/",
        "meaning": "Em ra ngoài được không ạ?"
      },
      {
        "text": "No, you can't.",
        "ipa": "/nəʊ, juː kɑːnt/",
        "meaning": "Không, em không được ra."
      }
    ]
  },
  {
    "id": "en-3-grammar-13",
    "grade": 3,
    "category": "grammar",
    "no": 13,
    "title": "What colour is it?",
    "shortTitle": "What colour is it?",
    "titleVi": "Hỏi màu sắc",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What colour is it? / What colour are they?",
      "Trả lời: It's + màu. / They're + màu."
    ],
    "concept": [
      "Dùng \"What colour ...?\" để hỏi màu sắc; một vật dùng \"is it\", nhiều vật dùng \"are they\"."
    ],
    "examples": [
      {
        "text": "What colour is your pen?",
        "ipa": "/wɒt ˈkʌlər ɪz jɔː pen/",
        "meaning": "Bút của bạn màu gì?"
      },
      {
        "text": "It's blue.",
        "ipa": "/ɪts bluː/",
        "meaning": "Nó màu xanh dương."
      },
      {
        "text": "What colour are your books?",
        "ipa": "/wɒt ˈkʌlər ɑː jɔː bʊks/",
        "meaning": "Sách của bạn màu gì?"
      },
      {
        "text": "They're green.",
        "ipa": "/ðeə ɡriːn/",
        "meaning": "Chúng màu xanh lá."
      }
    ]
  },
  {
    "id": "en-3-grammar-14",
    "grade": 3,
    "category": "grammar",
    "no": 14,
    "title": "Prepositions: in / on / under",
    "shortTitle": "Prepositions: in / on / under",
    "titleVi": "Giới từ chỉ vị trí",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "in: ở trong; on: ở trên; under: ở dưới.",
      "Hỏi: Where's the ...? – It's in / on / under the ..."
    ],
    "concept": [
      "Giới từ chỉ vị trí cho biết đồ vật nằm ở đâu so với vật khác."
    ],
    "examples": [
      {
        "text": "Where's the ball?",
        "ipa": "/weəz ðə bɔːl/",
        "meaning": "Quả bóng ở đâu?"
      },
      {
        "text": "It's under the bed.",
        "ipa": "/ɪts ˈʌndə ðə bed/",
        "meaning": "Nó ở dưới gầm giường."
      },
      {
        "text": "The book is on the desk.",
        "ipa": "/ðə bʊk ɪz ɒn ðə desk/",
        "meaning": "Quyển sách ở trên bàn."
      },
      {
        "text": "The pen is in the bag.",
        "ipa": "/ðə pen ɪz ɪn ðə bæɡ/",
        "meaning": "Cái bút ở trong cặp."
      }
    ]
  },
  {
    "id": "en-3-grammar-15",
    "grade": 3,
    "category": "grammar",
    "no": 15,
    "title": "What's his / her job?",
    "shortTitle": "What's his / her job?",
    "titleVi": "Hỏi nghề nghiệp",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's his / her job?",
      "Trả lời: He's / She's a / an + nghề."
    ],
    "concept": [
      "Dùng \"What's his / her job?\" để hỏi nghề nghiệp; \"his\" cho nam, \"her\" cho nữ."
    ],
    "examples": [
      {
        "text": "What's his job?",
        "ipa": "/wɒts hɪz dʒɒb/",
        "meaning": "Nghề của ông ấy là gì?"
      },
      {
        "text": "He's a doctor.",
        "ipa": "/hiːz ə ˈdɒktə/",
        "meaning": "Ông ấy là bác sĩ."
      },
      {
        "text": "What's her job?",
        "ipa": "/wɒts hɜː dʒɒb/",
        "meaning": "Nghề của bà ấy là gì?"
      },
      {
        "text": "She's a teacher.",
        "ipa": "/ʃiːz ə ˈtiːtʃə/",
        "meaning": "Bà ấy là giáo viên."
      }
    ]
  },
  {
    "id": "en-4-unit-1",
    "grade": 4,
    "category": "unit",
    "no": 1,
    "title": "Unit 1: My friends",
    "shortTitle": "My friends",
    "titleVi": "Bạn bè của mình",
    "titleIpa": "/ˈjuːnɪt wʌn maɪ frendz/",
    "words": [
      {
        "text": "Vietnam",
        "ipa": "/ˌvjetˈnæm/",
        "meaning": "Việt Nam"
      },
      {
        "text": "America",
        "ipa": "/əˈmerɪkə/",
        "meaning": "nước Mỹ"
      },
      {
        "text": "Australia",
        "ipa": "/ɒˈstreɪliə/",
        "meaning": "nước Úc"
      },
      {
        "text": "Japan",
        "ipa": "/dʒəˈpæn/",
        "meaning": "Nhật Bản"
      },
      {
        "text": "Malaysia",
        "ipa": "/məˈleɪziə/",
        "meaning": "Ma-lai-xi-a"
      },
      {
        "text": "Thailand",
        "ipa": "/ˈtaɪlænd/",
        "meaning": "Thái Lan"
      }
    ],
    "sentences": [
      {
        "text": "Where are you from?",
        "ipa": "/weər ɑː juː frɒm/",
        "meaning": "Bạn đến từ đâu?"
      },
      {
        "text": "I'm from Japan.",
        "ipa": "/aɪm frəm dʒəˈpæn/",
        "meaning": "Mình đến từ Nhật Bản."
      },
      {
        "text": "Where's she from?",
        "ipa": "/weəz ʃiː frɒm/",
        "meaning": "Cô ấy đến từ đâu?"
      },
      {
        "text": "She's from Australia.",
        "ipa": "/ʃiːz frəm ɒˈstreɪliə/",
        "meaning": "Cô ấy đến từ nước Úc."
      }
    ]
  },
  {
    "id": "en-4-unit-2",
    "grade": 4,
    "category": "unit",
    "no": 2,
    "title": "Unit 2: Time and daily routines",
    "shortTitle": "Time and daily routines",
    "titleVi": "Thời gian và thói quen hằng ngày",
    "titleIpa": "/ˈjuːnɪt tuː taɪm ənd ˈdeɪli ruːˈtiːnz/",
    "words": [
      {
        "text": "o'clock",
        "ipa": "/əˈklɒk/",
        "meaning": "giờ đúng"
      },
      {
        "text": "get up",
        "ipa": "/ɡet ʌp/",
        "meaning": "thức dậy"
      },
      {
        "text": "have breakfast",
        "ipa": "/hæv ˈbrekfəst/",
        "meaning": "ăn sáng"
      },
      {
        "text": "go to school",
        "ipa": "/ɡəʊ tə skuːl/",
        "meaning": "đi học"
      },
      {
        "text": "go to bed",
        "ipa": "/ɡəʊ tə bed/",
        "meaning": "đi ngủ"
      }
    ],
    "sentences": [
      {
        "text": "What time is it?",
        "ipa": "/wɒt taɪm ɪz ɪt/",
        "meaning": "Mấy giờ rồi?"
      },
      {
        "text": "It's seven o'clock.",
        "ipa": "/ɪts ˈsevn əˈklɒk/",
        "meaning": "Bảy giờ đúng."
      },
      {
        "text": "What time do you get up?",
        "ipa": "/wɒt taɪm duː juː ɡet ʌp/",
        "meaning": "Bạn thức dậy lúc mấy giờ?"
      },
      {
        "text": "I get up at six o'clock.",
        "ipa": "/aɪ ɡet ʌp ət sɪks əˈklɒk/",
        "meaning": "Mình thức dậy lúc sáu giờ."
      }
    ]
  },
  {
    "id": "en-4-unit-3",
    "grade": 4,
    "category": "unit",
    "no": 3,
    "title": "Unit 3: My week",
    "shortTitle": "My week",
    "titleVi": "Tuần của mình",
    "titleIpa": "/ˈjuːnɪt θriː maɪ wiːk/",
    "words": [
      {
        "text": "Monday",
        "ipa": "/ˈmʌndeɪ/",
        "meaning": "thứ Hai"
      },
      {
        "text": "Tuesday",
        "ipa": "/ˈtjuːzdeɪ/",
        "meaning": "thứ Ba"
      },
      {
        "text": "Wednesday",
        "ipa": "/ˈwenzdeɪ/",
        "meaning": "thứ Tư"
      },
      {
        "text": "Thursday",
        "ipa": "/ˈθɜːzdeɪ/",
        "meaning": "thứ Năm"
      },
      {
        "text": "Friday",
        "ipa": "/ˈfraɪdeɪ/",
        "meaning": "thứ Sáu"
      },
      {
        "text": "weekend",
        "ipa": "/ˌwiːkˈend/",
        "meaning": "cuối tuần"
      }
    ],
    "sentences": [
      {
        "text": "What day is it today?",
        "ipa": "/wɒt deɪ ɪz ɪt təˈdeɪ/",
        "meaning": "Hôm nay là thứ mấy?"
      },
      {
        "text": "It's Monday.",
        "ipa": "/ɪts ˈmʌndeɪ/",
        "meaning": "Hôm nay là thứ Hai."
      },
      {
        "text": "What do you do on Fridays?",
        "ipa": "/wɒt duː juː duː ɒn ˈfraɪdeɪz/",
        "meaning": "Bạn làm gì vào các ngày thứ Sáu?"
      },
      {
        "text": "I play football.",
        "ipa": "/aɪ pleɪ ˈfʊtbɔːl/",
        "meaning": "Mình chơi bóng đá."
      }
    ]
  },
  {
    "id": "en-4-unit-4",
    "grade": 4,
    "category": "unit",
    "no": 4,
    "title": "Unit 4: My birthday party",
    "shortTitle": "My birthday party",
    "titleVi": "Bữa tiệc sinh nhật của mình",
    "titleIpa": "/ˈjuːnɪt fɔː maɪ ˈbɜːθdeɪ ˈpɑːti/",
    "words": [
      {
        "text": "birthday",
        "ipa": "/ˈbɜːθdeɪ/",
        "meaning": "sinh nhật"
      },
      {
        "text": "party",
        "ipa": "/ˈpɑːti/",
        "meaning": "bữa tiệc"
      },
      {
        "text": "cake",
        "ipa": "/keɪk/",
        "meaning": "bánh ngọt"
      },
      {
        "text": "candle",
        "ipa": "/ˈkændl/",
        "meaning": "cây nến"
      },
      {
        "text": "January",
        "ipa": "/ˈdʒænjuəri/",
        "meaning": "tháng Một"
      },
      {
        "text": "October",
        "ipa": "/ɒkˈtəʊbə(r)/",
        "meaning": "tháng Mười"
      }
    ],
    "sentences": [
      {
        "text": "When's your birthday?",
        "ipa": "/wenz jɔː ˈbɜːθdeɪ/",
        "meaning": "Sinh nhật bạn khi nào?"
      },
      {
        "text": "It's in October.",
        "ipa": "/ɪts ɪn ɒkˈtəʊbə/",
        "meaning": "Vào tháng Mười."
      },
      {
        "text": "Happy birthday!",
        "ipa": "/ˈhæpi ˈbɜːθdeɪ/",
        "meaning": "Chúc mừng sinh nhật!"
      },
      {
        "text": "Let's have some cake.",
        "ipa": "/lets hæv səm keɪk/",
        "meaning": "Cùng ăn bánh nào."
      }
    ]
  },
  {
    "id": "en-4-unit-5",
    "grade": 4,
    "category": "unit",
    "no": 5,
    "title": "Unit 5: Things we can do",
    "shortTitle": "Things we can do",
    "titleVi": "Những việc chúng mình có thể làm",
    "titleIpa": "/ˈjuːnɪt faɪv θɪŋz wiː kæn duː/",
    "words": [
      {
        "text": "swim",
        "ipa": "/swɪm/",
        "meaning": "bơi"
      },
      {
        "text": "cook",
        "ipa": "/kʊk/",
        "meaning": "nấu ăn"
      },
      {
        "text": "ride a bike",
        "ipa": "/raɪd ə baɪk/",
        "meaning": "đi xe đạp"
      },
      {
        "text": "play the piano",
        "ipa": "/pleɪ ðə piˈænəʊ/",
        "meaning": "chơi đàn piano"
      },
      {
        "text": "roller skate",
        "ipa": "/ˈrəʊlə skeɪt/",
        "meaning": "trượt patin"
      }
    ],
    "sentences": [
      {
        "text": "Can you swim?",
        "ipa": "/kæn juː swɪm/",
        "meaning": "Bạn có biết bơi không?"
      },
      {
        "text": "Yes, I can.",
        "ipa": "/jes, aɪ kæn/",
        "meaning": "Có, mình biết."
      },
      {
        "text": "What can you do?",
        "ipa": "/wɒt kæn juː duː/",
        "meaning": "Bạn có thể làm gì?"
      },
      {
        "text": "I can ride a bike.",
        "ipa": "/aɪ kæn raɪd ə baɪk/",
        "meaning": "Mình có thể đi xe đạp."
      }
    ]
  },
  {
    "id": "en-4-unit-6",
    "grade": 4,
    "category": "unit",
    "no": 6,
    "title": "Unit 6: Our school facilities",
    "shortTitle": "Our school facilities",
    "titleVi": "Cơ sở vật chất của trường",
    "titleIpa": "/ˈjuːnɪt sɪks ˈaʊə skuːl fəˈsɪlətiz/",
    "words": [
      {
        "text": "school",
        "ipa": "/skuːl/",
        "meaning": "trường học"
      },
      {
        "text": "garden",
        "ipa": "/ˈɡɑːdn/",
        "meaning": "khu vườn"
      },
      {
        "text": "computer room",
        "ipa": "/kəmˈpjuːtə ruːm/",
        "meaning": "phòng máy tính"
      },
      {
        "text": "building",
        "ipa": "/ˈbɪldɪŋ/",
        "meaning": "tòa nhà"
      },
      {
        "text": "playground",
        "ipa": "/ˈpleɪɡraʊnd/",
        "meaning": "sân chơi"
      }
    ],
    "sentences": [
      {
        "text": "Where is your school?",
        "ipa": "/weər ɪz jɔː skuːl/",
        "meaning": "Trường bạn ở đâu?"
      },
      {
        "text": "It's in the village.",
        "ipa": "/ɪts ɪn ðə ˈvɪlɪdʒ/",
        "meaning": "Trường ở trong làng."
      },
      {
        "text": "Is there a garden at your school?",
        "ipa": "/ɪz ðeər ə ˈɡɑːdn ət jɔː skuːl/",
        "meaning": "Trường bạn có vườn không?"
      },
      {
        "text": "Yes, there is.",
        "ipa": "/jes, ðeər ɪz/",
        "meaning": "Có."
      }
    ]
  },
  {
    "id": "en-4-unit-7",
    "grade": 4,
    "category": "unit",
    "no": 7,
    "title": "Unit 7: Our timetables",
    "shortTitle": "Our timetables",
    "titleVi": "Thời khóa biểu của chúng mình",
    "titleIpa": "/ˈjuːnɪt ˈsevn ˈaʊə ˈtaɪmteɪblz/",
    "words": [
      {
        "text": "Maths",
        "ipa": "/mæθs/",
        "meaning": "môn Toán"
      },
      {
        "text": "English",
        "ipa": "/ˈɪŋɡlɪʃ/",
        "meaning": "môn Tiếng Anh"
      },
      {
        "text": "Science",
        "ipa": "/ˈsaɪəns/",
        "meaning": "môn Khoa học"
      },
      {
        "text": "Music",
        "ipa": "/ˈmjuːzɪk/",
        "meaning": "môn Âm nhạc"
      },
      {
        "text": "Art",
        "ipa": "/ɑːt/",
        "meaning": "môn Mĩ thuật"
      },
      {
        "text": "PE",
        "ipa": "/ˌpiː ˈiː/",
        "meaning": "môn Thể dục"
      }
    ],
    "sentences": [
      {
        "text": "When do you have English?",
        "ipa": "/wen duː juː hæv ˈɪŋɡlɪʃ/",
        "meaning": "Khi nào bạn học Tiếng Anh?"
      },
      {
        "text": "I have it on Mondays.",
        "ipa": "/aɪ hæv ɪt ɒn ˈmʌndeɪz/",
        "meaning": "Mình học vào các ngày thứ Hai."
      },
      {
        "text": "I have Maths and Art today.",
        "ipa": "/aɪ hæv mæθs ənd ɑːt təˈdeɪ/",
        "meaning": "Hôm nay mình học Toán và Mĩ thuật."
      }
    ]
  },
  {
    "id": "en-4-unit-8",
    "grade": 4,
    "category": "unit",
    "no": 8,
    "title": "Unit 8: My favourite subjects",
    "shortTitle": "My favourite subjects",
    "titleVi": "Môn học yêu thích của mình",
    "titleIpa": "/ˈjuːnɪt eɪt maɪ ˈfeɪvərɪt ˈsʌbdʒɪkts/",
    "words": [
      {
        "text": "favourite",
        "ipa": "/ˈfeɪvərɪt/",
        "meaning": "yêu thích"
      },
      {
        "text": "subject",
        "ipa": "/ˈsʌbdʒɪkt/",
        "meaning": "môn học"
      },
      {
        "text": "Vietnamese",
        "ipa": "/ˌvjetnəˈmiːz/",
        "meaning": "môn Tiếng Việt"
      },
      {
        "text": "History",
        "ipa": "/ˈhɪstri/",
        "meaning": "môn Lịch sử"
      },
      {
        "text": "IT",
        "ipa": "/ˌaɪ ˈtiː/",
        "meaning": "môn Tin học"
      },
      {
        "text": "interesting",
        "ipa": "/ˈɪntrəstɪŋ/",
        "meaning": "thú vị"
      }
    ],
    "sentences": [
      {
        "text": "What's your favourite subject?",
        "ipa": "/wɒts jɔː ˈfeɪvərɪt ˈsʌbdʒɪkt/",
        "meaning": "Môn học yêu thích của bạn là gì?"
      },
      {
        "text": "It's English.",
        "ipa": "/ɪts ˈɪŋɡlɪʃ/",
        "meaning": "Đó là môn Tiếng Anh."
      },
      {
        "text": "Why do you like Science?",
        "ipa": "/waɪ duː juː laɪk ˈsaɪəns/",
        "meaning": "Tại sao bạn thích môn Khoa học?"
      },
      {
        "text": "Because it's interesting.",
        "ipa": "/bɪˈkɒz ɪts ˈɪntrəstɪŋ/",
        "meaning": "Vì nó thú vị."
      }
    ]
  },
  {
    "id": "en-4-unit-9",
    "grade": 4,
    "category": "unit",
    "no": 9,
    "title": "Unit 9: Our sports day",
    "shortTitle": "Our sports day",
    "titleVi": "Ngày hội thể thao",
    "titleIpa": "/ˈjuːnɪt naɪn ˈaʊə spɔːts deɪ/",
    "words": [
      {
        "text": "sports day",
        "ipa": "/ˈspɔːts deɪ/",
        "meaning": "ngày hội thể thao"
      },
      {
        "text": "running",
        "ipa": "/ˈrʌnɪŋ/",
        "meaning": "chạy"
      },
      {
        "text": "basketball",
        "ipa": "/ˈbɑːskɪtbɔːl/",
        "meaning": "bóng rổ"
      },
      {
        "text": "badminton",
        "ipa": "/ˈbædmɪntən/",
        "meaning": "cầu lông"
      },
      {
        "text": "table tennis",
        "ipa": "/ˈteɪbl ˌtenɪs/",
        "meaning": "bóng bàn"
      }
    ],
    "sentences": [
      {
        "text": "When is your sports day?",
        "ipa": "/wen ɪz jɔː ˈspɔːts deɪ/",
        "meaning": "Ngày hội thể thao của bạn là khi nào?"
      },
      {
        "text": "It's in November.",
        "ipa": "/ɪts ɪn nəʊˈvembə/",
        "meaning": "Vào tháng Mười một."
      },
      {
        "text": "They're playing basketball.",
        "ipa": "/ðeə ˈpleɪɪŋ ˈbɑːskɪtbɔːl/",
        "meaning": "Họ đang chơi bóng rổ."
      }
    ]
  },
  {
    "id": "en-4-unit-10",
    "grade": 4,
    "category": "unit",
    "no": 10,
    "title": "Unit 10: Our summer holidays",
    "shortTitle": "Our summer holidays",
    "titleVi": "Kì nghỉ hè của chúng mình",
    "titleIpa": "/ˈjuːnɪt ten ˈaʊə ˈsʌmə ˈhɒlədeɪz/",
    "words": [
      {
        "text": "beach",
        "ipa": "/biːtʃ/",
        "meaning": "bãi biển"
      },
      {
        "text": "countryside",
        "ipa": "/ˈkʌntrisaɪd/",
        "meaning": "nông thôn"
      },
      {
        "text": "city",
        "ipa": "/ˈsɪti/",
        "meaning": "thành phố"
      },
      {
        "text": "holiday",
        "ipa": "/ˈhɒlədeɪ/",
        "meaning": "kì nghỉ"
      },
      {
        "text": "last summer",
        "ipa": "/lɑːst ˈsʌmə(r)/",
        "meaning": "hè năm ngoái"
      }
    ],
    "sentences": [
      {
        "text": "Where were you last summer?",
        "ipa": "/weə wɜː juː lɑːst ˈsʌmə/",
        "meaning": "Hè năm ngoái bạn ở đâu?"
      },
      {
        "text": "I was at the beach.",
        "ipa": "/aɪ wəz ət ðə biːtʃ/",
        "meaning": "Mình ở biển."
      },
      {
        "text": "What did you do?",
        "ipa": "/wɒt dɪd juː duː/",
        "meaning": "Bạn đã làm gì?"
      },
      {
        "text": "I swam in the sea.",
        "ipa": "/aɪ swæm ɪn ðə siː/",
        "meaning": "Mình đã bơi ở biển."
      }
    ]
  },
  {
    "id": "en-4-unit-11",
    "grade": 4,
    "category": "unit",
    "no": 11,
    "title": "Unit 11: My home",
    "shortTitle": "My home",
    "titleVi": "Nhà của mình",
    "titleIpa": "/ˈjuːnɪt ɪˈlevn maɪ həʊm/",
    "words": [
      {
        "text": "road",
        "ipa": "/rəʊd/",
        "meaning": "con đường"
      },
      {
        "text": "street",
        "ipa": "/striːt/",
        "meaning": "đường phố"
      },
      {
        "text": "busy",
        "ipa": "/ˈbɪzi/",
        "meaning": "đông đúc"
      },
      {
        "text": "quiet",
        "ipa": "/ˈkwaɪət/",
        "meaning": "yên tĩnh"
      },
      {
        "text": "noisy",
        "ipa": "/ˈnɔɪzi/",
        "meaning": "ồn ào"
      }
    ],
    "sentences": [
      {
        "text": "Where do you live?",
        "ipa": "/weə duː juː lɪv/",
        "meaning": "Bạn sống ở đâu?"
      },
      {
        "text": "I live in a quiet street.",
        "ipa": "/aɪ lɪv ɪn ə ˈkwaɪət striːt/",
        "meaning": "Mình sống ở một con phố yên tĩnh."
      },
      {
        "text": "What's the street like?",
        "ipa": "/wɒts ðə striːt laɪk/",
        "meaning": "Con phố đó như thế nào?"
      },
      {
        "text": "It's busy and noisy.",
        "ipa": "/ɪts ˈbɪzi ənd ˈnɔɪzi/",
        "meaning": "Nó đông đúc và ồn ào."
      }
    ]
  },
  {
    "id": "en-4-unit-12",
    "grade": 4,
    "category": "unit",
    "no": 12,
    "title": "Unit 12: Jobs",
    "shortTitle": "Jobs",
    "titleVi": "Nghề nghiệp",
    "titleIpa": "/ˈjuːnɪt twelv dʒɒbz/",
    "words": [
      {
        "text": "actor",
        "ipa": "/ˈæktə(r)/",
        "meaning": "diễn viên"
      },
      {
        "text": "singer",
        "ipa": "/ˈsɪŋə(r)/",
        "meaning": "ca sĩ"
      },
      {
        "text": "nurse",
        "ipa": "/nɜːs/",
        "meaning": "y tá"
      },
      {
        "text": "cook",
        "ipa": "/kʊk/",
        "meaning": "đầu bếp"
      },
      {
        "text": "office",
        "ipa": "/ˈɒfɪs/",
        "meaning": "văn phòng"
      },
      {
        "text": "hospital",
        "ipa": "/ˈhɒspɪtl/",
        "meaning": "bệnh viện"
      }
    ],
    "sentences": [
      {
        "text": "What does your father do?",
        "ipa": "/wɒt dʌz jɔː ˈfɑːðə duː/",
        "meaning": "Bố bạn làm nghề gì?"
      },
      {
        "text": "He's a cook.",
        "ipa": "/hiːz ə kʊk/",
        "meaning": "Bố mình là đầu bếp."
      },
      {
        "text": "Where does she work?",
        "ipa": "/weə dʌz ʃiː wɜːk/",
        "meaning": "Cô ấy làm việc ở đâu?"
      },
      {
        "text": "She works in a hospital.",
        "ipa": "/ʃiː wɜːks ɪn ə ˈhɒspɪtl/",
        "meaning": "Cô ấy làm việc ở bệnh viện."
      }
    ]
  },
  {
    "id": "en-4-unit-13",
    "grade": 4,
    "category": "unit",
    "no": 13,
    "title": "Unit 13: Appearance",
    "shortTitle": "Appearance",
    "titleVi": "Ngoại hình",
    "titleIpa": "/ˈjuːnɪt ˌθɜːˈtiːn əˈpɪərəns/",
    "words": [
      {
        "text": "tall",
        "ipa": "/tɔːl/",
        "meaning": "cao"
      },
      {
        "text": "short",
        "ipa": "/ʃɔːt/",
        "meaning": "thấp"
      },
      {
        "text": "big",
        "ipa": "/bɪɡ/",
        "meaning": "to"
      },
      {
        "text": "slim",
        "ipa": "/slɪm/",
        "meaning": "mảnh khảnh"
      },
      {
        "text": "young",
        "ipa": "/jʌŋ/",
        "meaning": "trẻ"
      },
      {
        "text": "old",
        "ipa": "/əʊld/",
        "meaning": "già"
      }
    ],
    "sentences": [
      {
        "text": "What does he look like?",
        "ipa": "/wɒt dʌz hiː lʊk laɪk/",
        "meaning": "Anh ấy trông như thế nào?"
      },
      {
        "text": "He's tall and slim.",
        "ipa": "/hiːz tɔːl ənd slɪm/",
        "meaning": "Anh ấy cao và mảnh khảnh."
      },
      {
        "text": "My brother is taller than me.",
        "ipa": "/maɪ ˈbrʌðər ɪz ˈtɔːlə ðən miː/",
        "meaning": "Anh trai mình cao hơn mình."
      }
    ]
  },
  {
    "id": "en-4-unit-14",
    "grade": 4,
    "category": "unit",
    "no": 14,
    "title": "Unit 14: Daily activities",
    "shortTitle": "Daily activities",
    "titleVi": "Hoạt động hằng ngày",
    "titleIpa": "/ˈjuːnɪt ˌfɔːˈtiːn ˈdeɪli ækˈtɪvətiz/",
    "words": [
      {
        "text": "wash my face",
        "ipa": "/wɒʃ maɪ feɪs/",
        "meaning": "rửa mặt"
      },
      {
        "text": "brush my teeth",
        "ipa": "/brʌʃ maɪ tiːθ/",
        "meaning": "đánh răng"
      },
      {
        "text": "do homework",
        "ipa": "/duː ˈhəʊmwɜːk/",
        "meaning": "làm bài tập"
      },
      {
        "text": "cook dinner",
        "ipa": "/kʊk ˈdɪnə(r)/",
        "meaning": "nấu bữa tối"
      },
      {
        "text": "watch TV",
        "ipa": "/wɒtʃ ˌtiːˈviː/",
        "meaning": "xem tivi"
      }
    ],
    "sentences": [
      {
        "text": "What do you do in the morning?",
        "ipa": "/wɒt duː juː duː ɪn ðə ˈmɔːnɪŋ/",
        "meaning": "Bạn làm gì vào buổi sáng?"
      },
      {
        "text": "I brush my teeth.",
        "ipa": "/aɪ brʌʃ maɪ tiːθ/",
        "meaning": "Mình đánh răng."
      },
      {
        "text": "She does her homework.",
        "ipa": "/ʃiː dʌz hɜː ˈhəʊmwɜːk/",
        "meaning": "Bạn ấy làm bài tập về nhà."
      }
    ]
  },
  {
    "id": "en-4-unit-15",
    "grade": 4,
    "category": "unit",
    "no": 15,
    "title": "Unit 15: My family's weekends",
    "shortTitle": "My family's weekends",
    "titleVi": "Cuối tuần của gia đình mình",
    "titleIpa": "/ˈjuːnɪt ˌfɪfˈtiːn maɪ ˈfæməliz ˌwiːkˈendz/",
    "words": [
      {
        "text": "cinema",
        "ipa": "/ˈsɪnəmə/",
        "meaning": "rạp chiếu phim"
      },
      {
        "text": "shopping centre",
        "ipa": "/ˈʃɒpɪŋ ˌsentə(r)/",
        "meaning": "trung tâm mua sắm"
      },
      {
        "text": "swimming pool",
        "ipa": "/ˈswɪmɪŋ puːl/",
        "meaning": "bể bơi"
      },
      {
        "text": "sports centre",
        "ipa": "/ˈspɔːts ˌsentə(r)/",
        "meaning": "trung tâm thể thao"
      },
      {
        "text": "Saturday",
        "ipa": "/ˈsætədeɪ/",
        "meaning": "thứ Bảy"
      }
    ],
    "sentences": [
      {
        "text": "Where were you last Saturday?",
        "ipa": "/weə wɜː juː lɑːst ˈsætədeɪ/",
        "meaning": "Thứ Bảy tuần trước bạn ở đâu?"
      },
      {
        "text": "I was at the swimming pool.",
        "ipa": "/aɪ wəz ət ðə ˈswɪmɪŋ puːl/",
        "meaning": "Mình ở bể bơi."
      },
      {
        "text": "I swam with my father.",
        "ipa": "/aɪ swæm wɪð maɪ ˈfɑːðə/",
        "meaning": "Mình đã bơi cùng bố."
      }
    ]
  },
  {
    "id": "en-4-unit-16",
    "grade": 4,
    "category": "unit",
    "no": 16,
    "title": "Unit 16: Weather",
    "shortTitle": "Weather",
    "titleVi": "Thời tiết",
    "titleIpa": "/ˈjuːnɪt ˌsɪksˈtiːn ˈweðə/",
    "words": [
      {
        "text": "sunny",
        "ipa": "/ˈsʌni/",
        "meaning": "có nắng"
      },
      {
        "text": "rainy",
        "ipa": "/ˈreɪni/",
        "meaning": "có mưa"
      },
      {
        "text": "cloudy",
        "ipa": "/ˈklaʊdi/",
        "meaning": "nhiều mây"
      },
      {
        "text": "windy",
        "ipa": "/ˈwɪndi/",
        "meaning": "có gió"
      },
      {
        "text": "hot",
        "ipa": "/hɒt/",
        "meaning": "nóng"
      },
      {
        "text": "cold",
        "ipa": "/kəʊld/",
        "meaning": "lạnh"
      }
    ],
    "sentences": [
      {
        "text": "What's the weather like today?",
        "ipa": "/wɒts ðə ˈweðə laɪk təˈdeɪ/",
        "meaning": "Hôm nay thời tiết thế nào?"
      },
      {
        "text": "It's sunny.",
        "ipa": "/ɪts ˈsʌni/",
        "meaning": "Trời nắng."
      },
      {
        "text": "Was it rainy yesterday?",
        "ipa": "/wɒz ɪt ˈreɪni ˈjestədeɪ/",
        "meaning": "Hôm qua trời có mưa không?"
      },
      {
        "text": "Yes, it was.",
        "ipa": "/jes, ɪt wɒz/",
        "meaning": "Có."
      }
    ]
  },
  {
    "id": "en-4-unit-17",
    "grade": 4,
    "category": "unit",
    "no": 17,
    "title": "Unit 17: In the city",
    "shortTitle": "In the city",
    "titleVi": "Ở thành phố",
    "titleIpa": "/ˈjuːnɪt ˌsevnˈtiːn ɪn ðə ˈsɪti/",
    "words": [
      {
        "text": "bus stop",
        "ipa": "/ˈbʌs stɒp/",
        "meaning": "bến xe buýt"
      },
      {
        "text": "post office",
        "ipa": "/ˈpəʊst ˌɒfɪs/",
        "meaning": "bưu điện"
      },
      {
        "text": "supermarket",
        "ipa": "/ˈsuːpəmɑːkɪt/",
        "meaning": "siêu thị"
      },
      {
        "text": "turn left",
        "ipa": "/tɜːn left/",
        "meaning": "rẽ trái"
      },
      {
        "text": "turn right",
        "ipa": "/tɜːn raɪt/",
        "meaning": "rẽ phải"
      }
    ],
    "sentences": [
      {
        "text": "Where's the post office?",
        "ipa": "/weəz ðə ˈpəʊst ˌɒfɪs/",
        "meaning": "Bưu điện ở đâu?"
      },
      {
        "text": "It's next to the bus stop.",
        "ipa": "/ɪts nekst tə ðə ˈbʌs stɒp/",
        "meaning": "Nó ở cạnh bến xe buýt."
      },
      {
        "text": "Go straight ahead.",
        "ipa": "/ɡəʊ streɪt əˈhed/",
        "meaning": "Đi thẳng về phía trước."
      }
    ]
  },
  {
    "id": "en-4-unit-18",
    "grade": 4,
    "category": "unit",
    "no": 18,
    "title": "Unit 18: At the shopping centre",
    "shortTitle": "At the shopping centre",
    "titleVi": "Ở trung tâm mua sắm",
    "titleIpa": "/ˈjuːnɪt ˌeɪˈtiːn ət ðə ˈʃɒpɪŋ ˈsentə/",
    "words": [
      {
        "text": "jacket",
        "ipa": "/ˈdʒækɪt/",
        "meaning": "áo khoác"
      },
      {
        "text": "T-shirt",
        "ipa": "/ˈtiː ʃɜːt/",
        "meaning": "áo phông"
      },
      {
        "text": "skirt",
        "ipa": "/skɜːt/",
        "meaning": "chân váy"
      },
      {
        "text": "shoes",
        "ipa": "/ʃuːz/",
        "meaning": "đôi giày"
      },
      {
        "text": "dollars",
        "ipa": "/ˈdɒləz/",
        "meaning": "đô la"
      }
    ],
    "sentences": [
      {
        "text": "How much is the T-shirt?",
        "ipa": "/haʊ mʌtʃ ɪz ðə ˈtiː ʃɜːt/",
        "meaning": "Cái áo phông giá bao nhiêu?"
      },
      {
        "text": "It's ten dollars.",
        "ipa": "/ɪts ten ˈdɒləz/",
        "meaning": "Nó giá mười đô la."
      },
      {
        "text": "I'd like this jacket.",
        "ipa": "/aɪd laɪk ðɪs ˈdʒækɪt/",
        "meaning": "Mình muốn mua chiếc áo khoác này."
      }
    ]
  },
  {
    "id": "en-4-unit-19",
    "grade": 4,
    "category": "unit",
    "no": 19,
    "title": "Unit 19: The animal world",
    "shortTitle": "The animal world",
    "titleVi": "Thế giới động vật",
    "titleIpa": "/ˈjuːnɪt ˌnaɪnˈtiːn ðə ˈænɪml wɜːld/",
    "words": [
      {
        "text": "crocodile",
        "ipa": "/ˈkrɒkədaɪl/",
        "meaning": "cá sấu"
      },
      {
        "text": "kangaroo",
        "ipa": "/ˌkæŋɡəˈruː/",
        "meaning": "chuột túi"
      },
      {
        "text": "lion",
        "ipa": "/ˈlaɪən/",
        "meaning": "sư tử"
      },
      {
        "text": "giraffe",
        "ipa": "/dʒəˈrɑːf/",
        "meaning": "hươu cao cổ"
      },
      {
        "text": "climb",
        "ipa": "/klaɪm/",
        "meaning": "leo trèo"
      }
    ],
    "sentences": [
      {
        "text": "What animal is this?",
        "ipa": "/wɒt ˈænɪml ɪz ðɪs/",
        "meaning": "Đây là con vật gì?"
      },
      {
        "text": "It's a kangaroo.",
        "ipa": "/ɪts ə ˌkæŋɡəˈruː/",
        "meaning": "Đó là con chuột túi."
      },
      {
        "text": "Kangaroos can jump.",
        "ipa": "/ˌkæŋɡəˈruːz kæn dʒʌmp/",
        "meaning": "Chuột túi có thể nhảy."
      },
      {
        "text": "Monkeys can climb.",
        "ipa": "/ˈmʌŋkiz kæn klaɪm/",
        "meaning": "Khỉ có thể leo trèo."
      }
    ]
  },
  {
    "id": "en-4-unit-20",
    "grade": 4,
    "category": "unit",
    "no": 20,
    "title": "Unit 20: At summer camp",
    "shortTitle": "At summer camp",
    "titleVi": "Ở trại hè",
    "titleIpa": "/ˈjuːnɪt ˈtwenti ət ˈsʌmə kæmp/",
    "words": [
      {
        "text": "camp",
        "ipa": "/kæmp/",
        "meaning": "trại"
      },
      {
        "text": "tent",
        "ipa": "/tent/",
        "meaning": "cái lều"
      },
      {
        "text": "campfire",
        "ipa": "/ˈkæmpfaɪə(r)/",
        "meaning": "lửa trại"
      },
      {
        "text": "put up",
        "ipa": "/pʊt ʌp/",
        "meaning": "dựng lên"
      },
      {
        "text": "sing songs",
        "ipa": "/sɪŋ sɒŋz/",
        "meaning": "hát"
      }
    ],
    "sentences": [
      {
        "text": "What are you doing?",
        "ipa": "/wɒt ɑː juː ˈduːɪŋ/",
        "meaning": "Các bạn đang làm gì?"
      },
      {
        "text": "We're putting up a tent.",
        "ipa": "/wɪə ˈpʊtɪŋ ʌp ə tent/",
        "meaning": "Chúng mình đang dựng lều."
      },
      {
        "text": "They're singing around the campfire.",
        "ipa": "/ðeə ˈsɪŋɪŋ əˈraʊnd ðə ˈkæmpfaɪə/",
        "meaning": "Họ đang hát quanh đống lửa trại."
      }
    ]
  },
  {
    "id": "en-4-grammar-1",
    "grade": 4,
    "category": "grammar",
    "no": 1,
    "title": "Where are you from?",
    "shortTitle": "Where are you from?",
    "titleVi": "Bạn đến từ đâu?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I'm from + tên nước.",
      "He's / She's from + tên nước."
    ],
    "concept": [
      "Dùng \"Where are you from?\" để hỏi một người đến từ đất nước nào.",
      "Trả lời bằng \"I'm from\" + tên nước."
    ],
    "examples": [
      {
        "text": "Where are you from?",
        "ipa": "/weər ɑː juː frɒm/",
        "meaning": "Bạn đến từ đâu?"
      },
      {
        "text": "I'm from Vietnam.",
        "ipa": "/aɪm frəm ˌvjetˈnæm/",
        "meaning": "Mình đến từ Việt Nam."
      },
      {
        "text": "Where is he from?",
        "ipa": "/weər ɪz hiː frɒm/",
        "meaning": "Cậu ấy đến từ đâu?"
      },
      {
        "text": "He's from Japan.",
        "ipa": "/hiːz frəm dʒəˈpæn/",
        "meaning": "Cậu ấy đến từ Nhật Bản."
      }
    ]
  },
  {
    "id": "en-4-grammar-2",
    "grade": 4,
    "category": "grammar",
    "no": 2,
    "title": "Telling the time",
    "shortTitle": "Telling the time",
    "titleVi": "Hỏi và nói giờ",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "It's + số + o'clock: ... giờ đúng.",
      "at + giờ: vào lúc ... giờ."
    ],
    "concept": [
      "Dùng \"What time is it?\" để hỏi bây giờ là mấy giờ.",
      "\"o'clock\" dùng cho giờ đúng; \"at\" + giờ để nói làm việc gì vào lúc mấy giờ."
    ],
    "examples": [
      {
        "text": "What time is it?",
        "ipa": "/wɒt taɪm ɪz ɪt/",
        "meaning": "Mấy giờ rồi?"
      },
      {
        "text": "It's nine o'clock.",
        "ipa": "/ɪts naɪn əˈklɒk/",
        "meaning": "Chín giờ đúng."
      },
      {
        "text": "I get up at six o'clock.",
        "ipa": "/aɪ ɡet ʌp ət sɪks əˈklɒk/",
        "meaning": "Mình thức dậy lúc sáu giờ."
      },
      {
        "text": "I go to bed at nine.",
        "ipa": "/aɪ ɡəʊ tə bed ət naɪn/",
        "meaning": "Mình đi ngủ lúc chín giờ."
      }
    ]
  },
  {
    "id": "en-4-grammar-3",
    "grade": 4,
    "category": "grammar",
    "no": 3,
    "title": "can / can't",
    "shortTitle": "can / can't",
    "titleVi": "Có thể / không thể",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "S + can + V: có thể làm gì.",
      "S + can't + V: không thể làm gì.",
      "Can you ...? – Yes, I can. / No, I can't."
    ],
    "concept": [
      "\"can\" dùng để nói ai đó có thể hoặc biết làm một việc; \"can't\" là không thể, không biết làm.",
      "Động từ đứng sau can / can't luôn giữ nguyên, không thêm s."
    ],
    "examples": [
      {
        "text": "I can swim.",
        "ipa": "/aɪ kæn swɪm/",
        "meaning": "Mình biết bơi."
      },
      {
        "text": "He can't cook.",
        "ipa": "/hiː kɑːnt kʊk/",
        "meaning": "Cậu ấy không biết nấu ăn."
      },
      {
        "text": "Can you ride a bike?",
        "ipa": "/kæn juː raɪd ə baɪk/",
        "meaning": "Bạn có biết đi xe đạp không?"
      },
      {
        "text": "Yes, I can.",
        "ipa": "/jes, aɪ kæn/",
        "meaning": "Có, mình biết."
      }
    ]
  },
  {
    "id": "en-4-grammar-4",
    "grade": 4,
    "category": "grammar",
    "no": 4,
    "title": "on + days of the week",
    "shortTitle": "on + days of the week",
    "titleVi": "Vào thứ ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "on + thứ: on Monday, on Friday.",
      "on Mondays = vào các ngày thứ Hai."
    ],
    "concept": [
      "Dùng \"on\" trước tên các ngày trong tuần để nói việc xảy ra vào ngày nào.",
      "Thêm \"s\" vào tên ngày (on Mondays) khi việc đó lặp lại vào ngày ấy hằng tuần."
    ],
    "examples": [
      {
        "text": "What day is it today?",
        "ipa": "/wɒt deɪ ɪz ɪt təˈdeɪ/",
        "meaning": "Hôm nay là thứ mấy?"
      },
      {
        "text": "It's Tuesday.",
        "ipa": "/ɪts ˈtjuːzdeɪ/",
        "meaning": "Hôm nay là thứ Ba."
      },
      {
        "text": "I have English on Mondays.",
        "ipa": "/aɪ hæv ˈɪŋɡlɪʃ ɒn ˈmʌndeɪz/",
        "meaning": "Mình học tiếng Anh vào các ngày thứ Hai."
      }
    ]
  },
  {
    "id": "en-4-grammar-5",
    "grade": 4,
    "category": "grammar",
    "no": 5,
    "title": "Present simple: he / she",
    "shortTitle": "Present simple: he / she",
    "titleVi": "Thì hiện tại đơn với he / she",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "He / She + V-s / V-es: he plays, she watches.",
      "Dùng cho thói quen hằng ngày."
    ],
    "concept": [
      "Thì hiện tại đơn dùng để nói về thói quen, việc làm hằng ngày.",
      "Khi chủ ngữ là he, she hoặc một người, động từ phải thêm \"s\" hoặc \"es\"."
    ],
    "examples": [
      {
        "text": "He gets up at six.",
        "ipa": "/hiː ɡets ʌp ət sɪks/",
        "meaning": "Cậu ấy thức dậy lúc sáu giờ."
      },
      {
        "text": "She watches TV in the evening.",
        "ipa": "/ʃiː ˈwɒtʃɪz ˌtiːˈviː ɪn ði ˈiːvnɪŋ/",
        "meaning": "Cô ấy xem tivi vào buổi tối."
      },
      {
        "text": "My father works in a hospital.",
        "ipa": "/maɪ ˈfɑːðə wɜːks ɪn ə ˈhɒspɪtl/",
        "meaning": "Bố mình làm việc ở bệnh viện."
      }
    ]
  },
  {
    "id": "en-4-grammar-6",
    "grade": 4,
    "category": "grammar",
    "no": 6,
    "title": "There is / There are",
    "shortTitle": "There is / There are",
    "titleVi": "Có ...",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "There is + a / an + danh từ số ít.",
      "There are + danh từ số nhiều."
    ],
    "concept": [
      "\"There is / There are\" dùng để giới thiệu ở một nơi nào đó có gì.",
      "Một thứ dùng \"There is\", từ hai thứ trở lên dùng \"There are\"."
    ],
    "examples": [
      {
        "text": "There is a garden at my school.",
        "ipa": "/ðeər ɪz ə ˈɡɑːdn ət maɪ skuːl/",
        "meaning": "Trường mình có một khu vườn."
      },
      {
        "text": "There are two buildings.",
        "ipa": "/ðeər ɑː tuː ˈbɪldɪŋz/",
        "meaning": "Có hai tòa nhà."
      },
      {
        "text": "Is there a library?",
        "ipa": "/ɪz ðeər ə ˈlaɪbrəri/",
        "meaning": "Có thư viện không?"
      },
      {
        "text": "Yes, there is.",
        "ipa": "/jes, ðeər ɪz/",
        "meaning": "Có."
      }
    ]
  },
  {
    "id": "en-4-grammar-7",
    "grade": 4,
    "category": "grammar",
    "no": 7,
    "title": "was / were",
    "shortTitle": "was / were",
    "titleVi": "Thì quá khứ của to be",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I / He / She / It + was.",
      "You / We / They + were."
    ],
    "concept": [
      "\"was\" và \"were\" là dạng quá khứ của \"am / is / are\", dùng khi nói về chuyện đã qua (hôm qua, năm ngoái...)."
    ],
    "examples": [
      {
        "text": "Where were you last summer?",
        "ipa": "/weə wɜː juː lɑːst ˈsʌmə/",
        "meaning": "Hè năm ngoái bạn ở đâu?"
      },
      {
        "text": "I was at the beach.",
        "ipa": "/aɪ wəz ət ðə biːtʃ/",
        "meaning": "Mình ở biển."
      },
      {
        "text": "It was sunny yesterday.",
        "ipa": "/ɪt wəz ˈsʌni ˈjestədeɪ/",
        "meaning": "Hôm qua trời nắng."
      }
    ]
  },
  {
    "id": "en-4-grammar-8",
    "grade": 4,
    "category": "grammar",
    "no": 8,
    "title": "Comparatives: taller / shorter",
    "shortTitle": "Comparatives: taller / shorter",
    "titleVi": "So sánh hơn",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Tính từ ngắn + er + than: taller than.",
      "Ví dụ: tall → taller, short → shorter, big → bigger."
    ],
    "concept": [
      "So sánh hơn dùng để so sánh hai người hoặc hai vật với nhau.",
      "Thêm \"er\" vào tính từ ngắn và dùng \"than\" (hơn) để nối hai đối tượng."
    ],
    "examples": [
      {
        "text": "Who is taller?",
        "ipa": "/huː ɪz ˈtɔːlə/",
        "meaning": "Ai cao hơn?"
      },
      {
        "text": "Tom is taller than Ben.",
        "ipa": "/tɒm ɪz ˈtɔːlə ðən ben/",
        "meaning": "Tom cao hơn Ben."
      },
      {
        "text": "My sister is shorter than me.",
        "ipa": "/maɪ ˈsɪstər ɪz ˈʃɔːtə ðən miː/",
        "meaning": "Em gái mình thấp hơn mình."
      }
    ]
  },
  {
    "id": "en-4-grammar-9",
    "grade": 4,
    "category": "grammar",
    "no": 9,
    "title": "When's your birthday?",
    "shortTitle": "When's your birthday?",
    "titleVi": "Hỏi ngày sinh nhật",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: When's your birthday?",
      "Trả lời: It's in + tháng. / It's on the + ngày (số thứ tự) + of + tháng."
    ],
    "concept": [
      "Dùng \"in\" trước tháng (in May), \"on\" trước ngày cụ thể (on the fifth of May)."
    ],
    "examples": [
      {
        "text": "When's your birthday?",
        "ipa": "/wenz jɔː ˈbɜːθdeɪ/",
        "meaning": "Sinh nhật bạn vào khi nào?"
      },
      {
        "text": "It's in May.",
        "ipa": "/ɪts ɪn meɪ/",
        "meaning": "Vào tháng Năm."
      },
      {
        "text": "It's on the fifth of May.",
        "ipa": "/ɪts ɒn ðə fɪfθ əv meɪ/",
        "meaning": "Vào ngày mùng năm tháng Năm."
      }
    ]
  },
  {
    "id": "en-4-grammar-10",
    "grade": 4,
    "category": "grammar",
    "no": 10,
    "title": "What subjects do you have?",
    "shortTitle": "What subjects do you have?",
    "titleVi": "Hỏi môn học",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What subjects do you have today?",
      "Trả lời: I have + tên môn học."
    ],
    "concept": [
      "Dùng câu này để hỏi về các môn học trong ngày; \"on + thứ\" để nói học vào ngày nào."
    ],
    "examples": [
      {
        "text": "What subjects do you have today?",
        "ipa": "/wɒt ˈsʌbdʒɪkts duː juː hæv təˈdeɪ/",
        "meaning": "Hôm nay bạn có những môn gì?"
      },
      {
        "text": "I have maths and English.",
        "ipa": "/aɪ hæv mæθs ənd ˈɪŋɡlɪʃ/",
        "meaning": "Mình có môn Toán và Tiếng Anh."
      },
      {
        "text": "When do you have music?",
        "ipa": "/wen duː juː hæv ˈmjuːzɪk/",
        "meaning": "Khi nào bạn có môn Âm nhạc?"
      },
      {
        "text": "I have it on Fridays.",
        "ipa": "/aɪ hæv ɪt ɒn ˈfraɪdeɪz/",
        "meaning": "Mình học môn đó vào các thứ Sáu."
      }
    ]
  },
  {
    "id": "en-4-grammar-11",
    "grade": 4,
    "category": "grammar",
    "no": 11,
    "title": "What's your favourite ...?",
    "shortTitle": "What's your favourite ...?",
    "titleVi": "Hỏi điều yêu thích nhất",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's your favourite + subject / food / colour?",
      "Trả lời: It's + ..."
    ],
    "concept": [
      "\"favourite\" nghĩa là yêu thích nhất; dùng để hỏi môn học, món ăn, màu sắc... mà ai đó thích nhất."
    ],
    "examples": [
      {
        "text": "What's your favourite subject?",
        "ipa": "/wɒts jɔː ˈfeɪvərɪt ˈsʌbdʒɪkt/",
        "meaning": "Môn học yêu thích của bạn là gì?"
      },
      {
        "text": "It's science.",
        "ipa": "/ɪts ˈsaɪəns/",
        "meaning": "Đó là môn Khoa học."
      },
      {
        "text": "Why do you like it?",
        "ipa": "/waɪ duː juː laɪk ɪt/",
        "meaning": "Tại sao bạn thích môn đó?"
      },
      {
        "text": "Because it's interesting.",
        "ipa": "/bɪˈkɒz ɪts ˈɪntrəstɪŋ/",
        "meaning": "Vì nó thú vị."
      }
    ]
  },
  {
    "id": "en-4-grammar-12",
    "grade": 4,
    "category": "grammar",
    "no": 12,
    "title": "What does he / she look like?",
    "shortTitle": "What does he / she look like?",
    "titleVi": "Hỏi về ngoại hình",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What does he / she look like?",
      "Trả lời: He's / She's + tính từ (tall, short, slim...)."
    ],
    "concept": [
      "Dùng câu này để hỏi về vóc dáng, khuôn mặt của một người (cao, thấp, gầy, tóc dài...)."
    ],
    "examples": [
      {
        "text": "What does your father look like?",
        "ipa": "/wɒt dʌz jɔː ˈfɑːðə lʊk laɪk/",
        "meaning": "Bố của bạn trông như thế nào?"
      },
      {
        "text": "He's tall and strong.",
        "ipa": "/hiːz tɔːl ənd strɒŋ/",
        "meaning": "Bố mình cao và khỏe."
      },
      {
        "text": "She has long hair.",
        "ipa": "/ʃiː hæz lɒŋ heə/",
        "meaning": "Cô ấy có mái tóc dài."
      }
    ]
  },
  {
    "id": "en-4-grammar-13",
    "grade": 4,
    "category": "grammar",
    "no": 13,
    "title": "Prepositions: next to / behind / opposite",
    "shortTitle": "Prepositions: next to / behind / opposite",
    "titleVi": "Giới từ chỉ vị trí",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "next to: bên cạnh; behind: phía sau; opposite: đối diện; between: ở giữa."
    ],
    "concept": [
      "Các giới từ này cho biết một nơi ở vị trí nào so với nơi khác: bên cạnh, phía sau, đối diện."
    ],
    "examples": [
      {
        "text": "Where's the library?",
        "ipa": "/weəz ðə ˈlaɪbrəri/",
        "meaning": "Thư viện ở đâu?"
      },
      {
        "text": "It's next to the gym.",
        "ipa": "/ɪts nekst tə ðə dʒɪm/",
        "meaning": "Nó ở cạnh phòng thể chất."
      },
      {
        "text": "The park is opposite the school.",
        "ipa": "/ðə pɑːk ɪz ˈɒpəzɪt ðə skuːl/",
        "meaning": "Công viên ở đối diện trường học."
      },
      {
        "text": "The garden is behind the house.",
        "ipa": "/ðə ˈɡɑːdn ɪz bɪˈhaɪnd ðə haʊs/",
        "meaning": "Khu vườn ở phía sau ngôi nhà."
      }
    ]
  },
  {
    "id": "en-4-grammar-14",
    "grade": 4,
    "category": "grammar",
    "no": 14,
    "title": "What's the weather like?",
    "shortTitle": "What's the weather like?",
    "titleVi": "Hỏi về thời tiết",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's the weather like today?",
      "Trả lời: It's + sunny / rainy / cloudy / windy / hot / cold."
    ],
    "concept": [
      "Dùng câu này để hỏi về thời tiết; trả lời bằng \"It's\" + tính từ chỉ thời tiết."
    ],
    "examples": [
      {
        "text": "What's the weather like today?",
        "ipa": "/wɒts ðə ˈweðə laɪk təˈdeɪ/",
        "meaning": "Hôm nay thời tiết thế nào?"
      },
      {
        "text": "It's sunny and hot.",
        "ipa": "/ɪts ˈsʌni ənd hɒt/",
        "meaning": "Trời nắng và nóng."
      },
      {
        "text": "It's cold and windy.",
        "ipa": "/ɪts kəʊld ənd ˈwɪndi/",
        "meaning": "Trời lạnh và có gió."
      }
    ]
  },
  {
    "id": "en-4-grammar-15",
    "grade": 4,
    "category": "grammar",
    "no": 15,
    "title": "How much is it?",
    "shortTitle": "How much is it?",
    "titleVi": "Hỏi giá tiền",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: How much is the + đồ vật? / How much are the + đồ vật (số nhiều)?",
      "Trả lời: It's / They're + giá tiền."
    ],
    "concept": [
      "Dùng \"How much ...?\" để hỏi giá tiền khi đi mua sắm."
    ],
    "examples": [
      {
        "text": "How much is the skirt?",
        "ipa": "/haʊ mʌtʃ ɪz ðə skɜːt/",
        "meaning": "Cái chân váy giá bao nhiêu?"
      },
      {
        "text": "It's fifty thousand dong.",
        "ipa": "/ɪts ˈfɪfti ˈθaʊznd dɒŋ/",
        "meaning": "Nó giá năm mươi nghìn đồng."
      },
      {
        "text": "How much are the shoes?",
        "ipa": "/haʊ mʌtʃ ɑː ðə ʃuːz/",
        "meaning": "Đôi giày giá bao nhiêu?"
      },
      {
        "text": "They're ten dollars.",
        "ipa": "/ðeə ten ˈdɒləz/",
        "meaning": "Chúng giá mười đô la."
      }
    ]
  },
  {
    "id": "en-4-grammar-16",
    "grade": 4,
    "category": "grammar",
    "no": 16,
    "title": "Past simple: What did you do?",
    "shortTitle": "Past simple: What did you do?",
    "titleVi": "Hỏi việc đã làm",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What did you do + thời gian trong quá khứ?",
      "Trả lời: I + động từ quá khứ (played, watched, went...)."
    ],
    "concept": [
      "Thì quá khứ đơn dùng để kể việc đã làm; động từ có quy tắc thêm \"-ed\", động từ bất quy tắc đổi dạng (go -> went)."
    ],
    "examples": [
      {
        "text": "What did you do yesterday?",
        "ipa": "/wɒt dɪd juː duː ˈjestədeɪ/",
        "meaning": "Hôm qua bạn đã làm gì?"
      },
      {
        "text": "I played football.",
        "ipa": "/aɪ pleɪd ˈfʊtbɔːl/",
        "meaning": "Mình đã chơi bóng đá."
      },
      {
        "text": "I watched TV.",
        "ipa": "/aɪ wɒtʃt ˌtiːˈviː/",
        "meaning": "Mình đã xem ti vi."
      },
      {
        "text": "We went to the beach.",
        "ipa": "/wiː went tə ðə biːtʃ/",
        "meaning": "Chúng mình đã đi biển."
      }
    ]
  },
  {
    "id": "en-5-unit-1",
    "grade": 5,
    "category": "unit",
    "no": 1,
    "title": "Unit 1: All about me!",
    "shortTitle": "All about me!",
    "titleVi": "Tất cả về mình!",
    "titleIpa": "/ˈjuːnɪt wʌn ɔːl əˈbaʊt miː/",
    "words": [
      {
        "text": "tiger",
        "ipa": "/ˈtaɪɡə(r)/",
        "meaning": "con hổ"
      },
      {
        "text": "dolphin",
        "ipa": "/ˈdɒlfɪn/",
        "meaning": "cá heo"
      },
      {
        "text": "hippo",
        "ipa": "/ˈhɪpəʊ/",
        "meaning": "con hà mã"
      },
      {
        "text": "village",
        "ipa": "/ˈvɪlɪdʒ/",
        "meaning": "ngôi làng"
      },
      {
        "text": "mountains",
        "ipa": "/ˈmaʊntənz/",
        "meaning": "núi"
      },
      {
        "text": "city",
        "ipa": "/ˈsɪti/",
        "meaning": "thành phố"
      },
      {
        "text": "countryside",
        "ipa": "/ˈkʌntrisaɪd/",
        "meaning": "nông thôn"
      },
      {
        "text": "sandwich",
        "ipa": "/ˈsænwɪtʃ/",
        "meaning": "bánh mì kẹp"
      }
    ],
    "sentences": [
      {
        "text": "Can you tell me about yourself?",
        "ipa": "/kæn juː tel miː əˈbaʊt jɔːˈself/",
        "meaning": "Bạn có thể kể cho mình nghe về bản thân không?"
      },
      {
        "text": "I'm Mai. I'm in Class 5A.",
        "ipa": "/aɪm maɪ. aɪm ɪn klɑːs faɪv eɪ/",
        "meaning": "Mình là Mai. Mình học lớp 5A."
      },
      {
        "text": "I live in a house in the countryside.",
        "ipa": "/aɪ lɪv ɪn ə haʊs ɪn ðə ˈkʌntrisaɪd/",
        "meaning": "Mình sống trong một ngôi nhà ở nông thôn."
      },
      {
        "text": "What's your favourite animal?",
        "ipa": "/wɒts jɔː ˈfeɪvərɪt ˈænɪml/",
        "meaning": "Con vật yêu thích của bạn là gì?"
      },
      {
        "text": "My favourite animal is a dolphin.",
        "ipa": "/maɪ ˈfeɪvərɪt ˈænɪml ɪz ə ˈdɒlfɪn/",
        "meaning": "Con vật yêu thích của mình là cá heo."
      },
      {
        "text": "I like playing table tennis.",
        "ipa": "/aɪ laɪk ˈpleɪɪŋ ˈteɪbl ˌtenɪs/",
        "meaning": "Mình thích chơi bóng bàn."
      }
    ]
  },
  {
    "id": "en-5-unit-2",
    "grade": 5,
    "category": "unit",
    "no": 2,
    "title": "Unit 2: Our homes",
    "shortTitle": "Our homes",
    "titleVi": "Ngôi nhà của chúng mình",
    "titleIpa": "/ˈjuːnɪt tuː ˈaʊə həʊmz/",
    "words": [
      {
        "text": "house",
        "ipa": "/haʊs/",
        "meaning": "ngôi nhà"
      },
      {
        "text": "flat",
        "ipa": "/flæt/",
        "meaning": "căn hộ"
      },
      {
        "text": "tower",
        "ipa": "/ˈtaʊə(r)/",
        "meaning": "tòa tháp"
      },
      {
        "text": "building",
        "ipa": "/ˈbɪldɪŋ/",
        "meaning": "tòa nhà"
      },
      {
        "text": "address",
        "ipa": "/əˈdres/",
        "meaning": "địa chỉ"
      },
      {
        "text": "street",
        "ipa": "/striːt/",
        "meaning": "đường phố"
      },
      {
        "text": "fifteen",
        "ipa": "/ˌfɪfˈtiːn/",
        "meaning": "mười lăm"
      },
      {
        "text": "ninety",
        "ipa": "/ˈnaɪnti/",
        "meaning": "chín mươi"
      }
    ],
    "sentences": [
      {
        "text": "Do you live in this house?",
        "ipa": "/duː juː lɪv ɪn ðɪs haʊs/",
        "meaning": "Bạn có sống trong ngôi nhà này không?"
      },
      {
        "text": "Yes, I do. / No, I don't.",
        "ipa": "/jes, aɪ duː. nəʊ, aɪ dəʊnt/",
        "meaning": "Có. / Không."
      },
      {
        "text": "I live in a flat in a tall building.",
        "ipa": "/aɪ lɪv ɪn ə flæt ɪn ə tɔːl ˈbɪldɪŋ/",
        "meaning": "Mình sống trong một căn hộ ở tòa nhà cao."
      },
      {
        "text": "What's your address?",
        "ipa": "/wɒts jɔːr əˈdres/",
        "meaning": "Địa chỉ của bạn là gì?"
      },
      {
        "text": "It's 55 Riverside Street.",
        "ipa": "/ɪts ˈfɪfti faɪv ˈrɪvəsaɪd striːt/",
        "meaning": "Đó là số 55 phố Riverside."
      },
      {
        "text": "My friend lives in a tower in this city.",
        "ipa": "/maɪ frend lɪvz ɪn ə ˈtaʊər ɪn ðɪs ˈsɪti/",
        "meaning": "Bạn mình sống trong một tòa tháp ở thành phố này."
      }
    ]
  },
  {
    "id": "en-5-unit-3",
    "grade": 5,
    "category": "unit",
    "no": 3,
    "title": "Unit 3: My foreign friends",
    "shortTitle": "My foreign friends",
    "titleVi": "Những người bạn nước ngoài của mình",
    "titleIpa": "/ˈjuːnɪt θriː maɪ ˈfɒrən frendz/",
    "words": [
      {
        "text": "polite",
        "ipa": "/pəˈlaɪt/",
        "meaning": "lịch sự"
      },
      {
        "text": "clever",
        "ipa": "/ˈklevə(r)/",
        "meaning": "thông minh"
      },
      {
        "text": "helpful",
        "ipa": "/ˈhelpfl/",
        "meaning": "hay giúp đỡ"
      },
      {
        "text": "creative",
        "ipa": "/kriˈeɪtɪv/",
        "meaning": "sáng tạo"
      },
      {
        "text": "active",
        "ipa": "/ˈæktɪv/",
        "meaning": "năng động"
      },
      {
        "text": "friendly",
        "ipa": "/ˈfrendli/",
        "meaning": "thân thiện"
      },
      {
        "text": "Australian",
        "ipa": "/ɒˈstreɪliən/",
        "meaning": "người Úc"
      },
      {
        "text": "Japanese",
        "ipa": "/ˌdʒæpəˈniːz/",
        "meaning": "người Nhật"
      }
    ],
    "sentences": [
      {
        "text": "What nationality is she?",
        "ipa": "/wɒt ˌnæʃəˈnæləti ɪz ʃiː/",
        "meaning": "Cô ấy là người nước nào?"
      },
      {
        "text": "She's Japanese.",
        "ipa": "/ʃiːz ˌdʒæpəˈniːz/",
        "meaning": "Cô ấy là người Nhật."
      },
      {
        "text": "What's he like?",
        "ipa": "/wɒts hiː laɪk/",
        "meaning": "Cậu ấy là người như thế nào?"
      },
      {
        "text": "He's clever and helpful.",
        "ipa": "/hiːz ˈklevər ənd ˈhelpfl/",
        "meaning": "Cậu ấy thông minh và hay giúp đỡ."
      },
      {
        "text": "His teachers are from America.",
        "ipa": "/hɪz ˈtiːtʃəz ɑː frəm əˈmerɪkə/",
        "meaning": "Thầy cô của cậu ấy đến từ nước Mỹ."
      },
      {
        "text": "They're American.",
        "ipa": "/ðeər əˈmerɪkən/",
        "meaning": "Họ là người Mỹ."
      }
    ]
  },
  {
    "id": "en-5-unit-4",
    "grade": 5,
    "category": "unit",
    "no": 4,
    "title": "Unit 4: Our free-time activities",
    "shortTitle": "Our free-time activities",
    "titleVi": "Hoạt động lúc rảnh rỗi",
    "titleIpa": "/ˈjuːnɪt fɔː ˈaʊə ˌfriː ˈtaɪm ækˈtɪvətiz/",
    "words": [
      {
        "text": "free time",
        "ipa": "/ˌfriː ˈtaɪm/",
        "meaning": "thời gian rảnh"
      },
      {
        "text": "surf the Internet",
        "ipa": "/sɜːf ði ˈɪntənet/",
        "meaning": "lướt mạng"
      },
      {
        "text": "go shopping",
        "ipa": "/ɡəʊ ˈʃɒpɪŋ/",
        "meaning": "đi mua sắm"
      },
      {
        "text": "do puzzles",
        "ipa": "/duː ˈpʌzlz/",
        "meaning": "chơi giải đố"
      },
      {
        "text": "water the flowers",
        "ipa": "/ˈwɔːtə ðə ˈflaʊəz/",
        "meaning": "tưới hoa"
      },
      {
        "text": "go fishing",
        "ipa": "/ɡəʊ ˈfɪʃɪŋ/",
        "meaning": "đi câu cá"
      }
    ],
    "sentences": [
      {
        "text": "What do you do in your free time?",
        "ipa": "/wɒt duː juː duː ɪn jɔː ˌfriː ˈtaɪm/",
        "meaning": "Bạn làm gì vào thời gian rảnh?"
      },
      {
        "text": "I surf the Internet.",
        "ipa": "/aɪ sɜːf ði ˈɪntənet/",
        "meaning": "Mình lướt mạng."
      },
      {
        "text": "What does your brother do in his free time?",
        "ipa": "/wɒt dʌz jɔː ˈbrʌðə duː ɪn hɪz ˌfriː ˈtaɪm/",
        "meaning": "Anh trai bạn làm gì vào thời gian rảnh?"
      },
      {
        "text": "He goes fishing.",
        "ipa": "/hiː ɡəʊz ˈfɪʃɪŋ/",
        "meaning": "Anh ấy đi câu cá."
      },
      {
        "text": "I go shopping with my mother at the weekend.",
        "ipa": "/aɪ ɡəʊ ˈʃɒpɪŋ wɪð maɪ ˈmʌðər ət ðə ˌwiːkˈend/",
        "meaning": "Mình đi mua sắm với mẹ vào cuối tuần."
      }
    ]
  },
  {
    "id": "en-5-unit-5",
    "grade": 5,
    "category": "unit",
    "no": 5,
    "title": "Unit 5: My future job",
    "shortTitle": "My future job",
    "titleVi": "Nghề nghiệp tương lai của mình",
    "titleIpa": "/ˈjuːnɪt faɪv maɪ ˈfjuːtʃə dʒɒb/",
    "words": [
      {
        "text": "gardener",
        "ipa": "/ˈɡɑːdnə(r)/",
        "meaning": "người làm vườn"
      },
      {
        "text": "firefighter",
        "ipa": "/ˈfaɪəfaɪtə(r)/",
        "meaning": "lính cứu hỏa"
      },
      {
        "text": "reporter",
        "ipa": "/rɪˈpɔːtə(r)/",
        "meaning": "phóng viên"
      },
      {
        "text": "writer",
        "ipa": "/ˈraɪtə(r)/",
        "meaning": "nhà văn"
      },
      {
        "text": "farmer",
        "ipa": "/ˈfɑːmə(r)/",
        "meaning": "nông dân"
      },
      {
        "text": "doctor",
        "ipa": "/ˈdɒktə(r)/",
        "meaning": "bác sĩ"
      }
    ],
    "sentences": [
      {
        "text": "What would you like to be in the future?",
        "ipa": "/wɒt wʊd juː laɪk tə biː ɪn ðə ˈfjuːtʃə/",
        "meaning": "Bạn muốn làm nghề gì trong tương lai?"
      },
      {
        "text": "I'd like to be a writer.",
        "ipa": "/aɪd laɪk tə biː ə ˈraɪtə/",
        "meaning": "Mình muốn trở thành nhà văn."
      },
      {
        "text": "Why would you like to be a firefighter?",
        "ipa": "/waɪ wʊd juː laɪk tə biː ə ˈfaɪəfaɪtə/",
        "meaning": "Tại sao bạn muốn trở thành lính cứu hỏa?"
      },
      {
        "text": "Because I'd like to help people.",
        "ipa": "/bɪˈkɒz aɪd laɪk tə help ˈpiːpl/",
        "meaning": "Vì mình muốn giúp đỡ mọi người."
      },
      {
        "text": "I'd like to be a doctor because I want to help sick people.",
        "ipa": "/aɪd laɪk tə biː ə ˈdɒktə bɪˈkɒz aɪ wɒnt tə help sɪk ˈpiːpl/",
        "meaning": "Mình muốn làm bác sĩ vì mình muốn giúp người bệnh."
      }
    ]
  },
  {
    "id": "en-5-unit-6",
    "grade": 5,
    "category": "unit",
    "no": 6,
    "title": "Unit 6: Our school rooms",
    "shortTitle": "Our school rooms",
    "titleVi": "Các phòng học ở trường",
    "titleIpa": "/ˈjuːnɪt sɪks ˈaʊə skuːl ruːmz/",
    "words": [
      {
        "text": "computer room",
        "ipa": "/kəmˈpjuːtə ruːm/",
        "meaning": "phòng máy tính"
      },
      {
        "text": "art room",
        "ipa": "/ˈɑːt ruːm/",
        "meaning": "phòng mĩ thuật"
      },
      {
        "text": "music room",
        "ipa": "/ˈmjuːzɪk ruːm/",
        "meaning": "phòng âm nhạc"
      },
      {
        "text": "library",
        "ipa": "/ˈlaɪbrəri/",
        "meaning": "thư viện"
      },
      {
        "text": "gym",
        "ipa": "/dʒɪm/",
        "meaning": "phòng thể dục"
      },
      {
        "text": "floor",
        "ipa": "/flɔː(r)/",
        "meaning": "tầng"
      },
      {
        "text": "corridor",
        "ipa": "/ˈkɒrɪdɔː(r)/",
        "meaning": "hành lang"
      }
    ],
    "sentences": [
      {
        "text": "Where's the computer room?",
        "ipa": "/weəz ðə kəmˈpjuːtə ruːm/",
        "meaning": "Phòng máy tính ở đâu?"
      },
      {
        "text": "It's on the second floor.",
        "ipa": "/ɪts ɒn ðə ˈsekənd flɔː/",
        "meaning": "Nó ở tầng hai."
      },
      {
        "text": "Go along the corridor and turn left.",
        "ipa": "/ɡəʊ əˈlɒŋ ðə ˈkɒrɪdɔːr ənd tɜːn left/",
        "meaning": "Đi dọc hành lang rồi rẽ trái."
      },
      {
        "text": "The library is next to the art room.",
        "ipa": "/ðə ˈlaɪbrəri ɪz nekst tə ði ˈɑːt ruːm/",
        "meaning": "Thư viện ở cạnh phòng mĩ thuật."
      },
      {
        "text": "Our gym is on the ground floor.",
        "ipa": "/ˈaʊə dʒɪm ɪz ɒn ðə ˈɡraʊnd flɔː/",
        "meaning": "Phòng thể dục của trường mình ở tầng trệt."
      }
    ]
  },
  {
    "id": "en-5-unit-7",
    "grade": 5,
    "category": "unit",
    "no": 7,
    "title": "Unit 7: Our favourite school activities",
    "shortTitle": "Our favourite school activities",
    "titleVi": "Hoạt động yêu thích ở trường",
    "titleIpa": "/ˈjuːnɪt ˈsevn ˈaʊə ˈfeɪvərɪt skuːl ækˈtɪvətiz/",
    "words": [
      {
        "text": "do projects",
        "ipa": "/duː ˈprɒdʒekts/",
        "meaning": "làm dự án"
      },
      {
        "text": "solve maths problems",
        "ipa": "/sɒlv mæθs ˈprɒbləmz/",
        "meaning": "giải toán"
      },
      {
        "text": "play games",
        "ipa": "/pleɪ ɡeɪmz/",
        "meaning": "chơi trò chơi"
      },
      {
        "text": "read books",
        "ipa": "/riːd bʊks/",
        "meaning": "đọc sách"
      },
      {
        "text": "sing songs",
        "ipa": "/sɪŋ sɒŋz/",
        "meaning": "hát"
      },
      {
        "text": "draw pictures",
        "ipa": "/drɔː ˈpɪktʃəz/",
        "meaning": "vẽ tranh"
      }
    ],
    "sentences": [
      {
        "text": "What school activity do you like?",
        "ipa": "/wɒt skuːl ækˈtɪvəti duː juː laɪk/",
        "meaning": "Bạn thích hoạt động nào ở trường?"
      },
      {
        "text": "I like doing projects.",
        "ipa": "/aɪ laɪk ˈduːɪŋ ˈprɒdʒekts/",
        "meaning": "Mình thích làm dự án."
      },
      {
        "text": "Why do you like solving maths problems?",
        "ipa": "/waɪ duː juː laɪk ˈsɒlvɪŋ mæθs ˈprɒbləmz/",
        "meaning": "Tại sao bạn thích giải toán?"
      },
      {
        "text": "Because it's fun.",
        "ipa": "/bɪˈkɒz ɪts fʌn/",
        "meaning": "Vì nó vui."
      },
      {
        "text": "We read books in the library every week.",
        "ipa": "/wiː riːd bʊks ɪn ðə ˈlaɪbrəri ˈevri wiːk/",
        "meaning": "Chúng mình đọc sách ở thư viện mỗi tuần."
      }
    ]
  },
  {
    "id": "en-5-unit-8",
    "grade": 5,
    "category": "unit",
    "no": 8,
    "title": "Unit 8: In our classroom",
    "shortTitle": "In our classroom",
    "titleVi": "Trong lớp học",
    "titleIpa": "/ˈjuːnɪt eɪt ɪn ˈaʊə ˈklɑːsruːm/",
    "words": [
      {
        "text": "notebook",
        "ipa": "/ˈnəʊtbʊk/",
        "meaning": "quyển vở"
      },
      {
        "text": "crayons",
        "ipa": "/ˈkreɪənz/",
        "meaning": "bút sáp màu"
      },
      {
        "text": "ruler",
        "ipa": "/ˈruːlə(r)/",
        "meaning": "thước kẻ"
      },
      {
        "text": "rubber",
        "ipa": "/ˈrʌbə(r)/",
        "meaning": "cục tẩy"
      },
      {
        "text": "pencil sharpener",
        "ipa": "/ˈpensl ˌʃɑːpnə(r)/",
        "meaning": "gọt bút chì"
      },
      {
        "text": "school bag",
        "ipa": "/ˈskuːl bæɡ/",
        "meaning": "cặp sách"
      }
    ],
    "sentences": [
      {
        "text": "Whose notebook is this?",
        "ipa": "/huːz ˈnəʊtbʊk ɪz ðɪs/",
        "meaning": "Quyển vở này của ai?"
      },
      {
        "text": "It's Mary's.",
        "ipa": "/ɪts ˈmeəriz/",
        "meaning": "Nó là của Mary."
      },
      {
        "text": "Where are the crayons?",
        "ipa": "/weər ɑː ðə ˈkreɪənz/",
        "meaning": "Bút sáp màu ở đâu?"
      },
      {
        "text": "They're on the teacher's desk.",
        "ipa": "/ðeər ɒn ðə ˈtiːtʃəz desk/",
        "meaning": "Chúng ở trên bàn cô giáo."
      },
      {
        "text": "My ruler is in my school bag.",
        "ipa": "/maɪ ˈruːlər ɪz ɪn maɪ ˈskuːl bæɡ/",
        "meaning": "Thước kẻ của mình ở trong cặp sách."
      }
    ]
  },
  {
    "id": "en-5-unit-9",
    "grade": 5,
    "category": "unit",
    "no": 9,
    "title": "Unit 9: Our outdoor activities",
    "shortTitle": "Our outdoor activities",
    "titleVi": "Hoạt động ngoài trời",
    "titleIpa": "/ˈjuːnɪt naɪn ˈaʊə ˈaʊtdɔː ækˈtɪvətiz/",
    "words": [
      {
        "text": "sports day",
        "ipa": "/ˈspɔːts deɪ/",
        "meaning": "ngày hội thể thao"
      },
      {
        "text": "volleyball",
        "ipa": "/ˈvɒlibɔːl/",
        "meaning": "bóng chuyền"
      },
      {
        "text": "football",
        "ipa": "/ˈfʊtbɔːl/",
        "meaning": "bóng đá"
      },
      {
        "text": "painted masks",
        "ipa": "/ˈpeɪntɪd mɑːsks/",
        "meaning": "đã vẽ mặt nạ"
      },
      {
        "text": "played",
        "ipa": "/pleɪd/",
        "meaning": "đã chơi"
      },
      {
        "text": "watched",
        "ipa": "/wɒtʃt/",
        "meaning": "đã xem"
      }
    ],
    "sentences": [
      {
        "text": "Where were you last weekend?",
        "ipa": "/weə wɜː juː lɑːst ˌwiːkˈend/",
        "meaning": "Cuối tuần trước bạn ở đâu?"
      },
      {
        "text": "I was at the sports day.",
        "ipa": "/aɪ wəz ət ðə ˈspɔːts deɪ/",
        "meaning": "Mình ở ngày hội thể thao."
      },
      {
        "text": "What did you do there?",
        "ipa": "/wɒt dɪd juː duː ðeə/",
        "meaning": "Bạn đã làm gì ở đó?"
      },
      {
        "text": "We played volleyball.",
        "ipa": "/wiː pleɪd ˈvɒlibɔːl/",
        "meaning": "Chúng mình đã chơi bóng chuyền."
      },
      {
        "text": "We painted masks in the school yard.",
        "ipa": "/wiː ˈpeɪntɪd mɑːsks ɪn ðə ˈskuːl jɑːd/",
        "meaning": "Chúng mình đã vẽ mặt nạ ở sân trường."
      }
    ]
  },
  {
    "id": "en-5-unit-10",
    "grade": 5,
    "category": "unit",
    "no": 10,
    "title": "Unit 10: Our school trip",
    "shortTitle": "Our school trip",
    "titleVi": "Chuyến đi của trường",
    "titleIpa": "/ˈjuːnɪt ten ˈaʊə skuːl trɪp/",
    "words": [
      {
        "text": "school trip",
        "ipa": "/ˈskuːl trɪp/",
        "meaning": "chuyến đi của trường"
      },
      {
        "text": "zoo",
        "ipa": "/zuː/",
        "meaning": "sở thú"
      },
      {
        "text": "bay",
        "ipa": "/beɪ/",
        "meaning": "vịnh"
      },
      {
        "text": "island",
        "ipa": "/ˈaɪlənd/",
        "meaning": "hòn đảo"
      },
      {
        "text": "cave",
        "ipa": "/keɪv/",
        "meaning": "hang động"
      },
      {
        "text": "beach",
        "ipa": "/biːtʃ/",
        "meaning": "bãi biển"
      }
    ],
    "sentences": [
      {
        "text": "Did you go on a school trip?",
        "ipa": "/dɪd juː ɡəʊ ɒn ə ˈskuːl trɪp/",
        "meaning": "Bạn có đi chuyến tham quan của trường không?"
      },
      {
        "text": "Yes, we did.",
        "ipa": "/jes, wiː dɪd/",
        "meaning": "Có, chúng mình có đi."
      },
      {
        "text": "Where did you go?",
        "ipa": "/weə dɪd juː ɡəʊ/",
        "meaning": "Các bạn đã đi đâu?"
      },
      {
        "text": "We went to Ha Long Bay.",
        "ipa": "/wiː went tə hɑː lɒŋ beɪ/",
        "meaning": "Chúng mình đã đi vịnh Hạ Long."
      },
      {
        "text": "We visited a big cave on an island.",
        "ipa": "/wiː ˈvɪzɪtɪd ə bɪɡ keɪv ɒn ən ˈaɪlənd/",
        "meaning": "Chúng mình đã tham quan một hang động lớn trên đảo."
      }
    ]
  },
  {
    "id": "en-5-unit-11",
    "grade": 5,
    "category": "unit",
    "no": 11,
    "title": "Unit 11: Family time",
    "shortTitle": "Family time",
    "titleVi": "Thời gian bên gia đình",
    "titleIpa": "/ˈjuːnɪt ɪˈlevn ˈfæməli taɪm/",
    "words": [
      {
        "text": "family",
        "ipa": "/ˈfæməli/",
        "meaning": "gia đình"
      },
      {
        "text": "cinema",
        "ipa": "/ˈsɪnəmə/",
        "meaning": "rạp chiếu phim"
      },
      {
        "text": "visited",
        "ipa": "/ˈvɪzɪtɪd/",
        "meaning": "đã thăm"
      },
      {
        "text": "cooked",
        "ipa": "/kʊkt/",
        "meaning": "đã nấu"
      },
      {
        "text": "cleaned",
        "ipa": "/kliːnd/",
        "meaning": "đã dọn dẹp"
      },
      {
        "text": "yesterday",
        "ipa": "/ˈjestədeɪ/",
        "meaning": "hôm qua"
      }
    ],
    "sentences": [
      {
        "text": "What did you do with your family yesterday?",
        "ipa": "/wɒt dɪd juː duː wɪð jɔː ˈfæməli ˈjestədeɪ/",
        "meaning": "Hôm qua bạn đã làm gì cùng gia đình?"
      },
      {
        "text": "We went to the cinema.",
        "ipa": "/wiː went tə ðə ˈsɪnəmə/",
        "meaning": "Chúng mình đã đi xem phim."
      },
      {
        "text": "Where did you go last Sunday?",
        "ipa": "/weə dɪd juː ɡəʊ lɑːst ˈsʌndeɪ/",
        "meaning": "Chủ nhật tuần trước bạn đã đi đâu?"
      },
      {
        "text": "We visited our grandparents.",
        "ipa": "/wiː ˈvɪzɪtɪd ˈaʊə ˈɡrænpeərənts/",
        "meaning": "Chúng mình đã đi thăm ông bà."
      },
      {
        "text": "My father cooked dinner for us.",
        "ipa": "/maɪ ˈfɑːðə kʊkt ˈdɪnə fər ʌs/",
        "meaning": "Bố mình đã nấu bữa tối cho cả nhà."
      }
    ]
  },
  {
    "id": "en-5-unit-12",
    "grade": 5,
    "category": "unit",
    "no": 12,
    "title": "Unit 12: Our Tet holiday",
    "shortTitle": "Our Tet holiday",
    "titleVi": "Tết của chúng mình",
    "titleIpa": "/ˈjuːnɪt twelv ˈaʊə tet ˈhɒlədeɪ/",
    "words": [
      {
        "text": "Tet",
        "ipa": "/tet/",
        "meaning": "Tết"
      },
      {
        "text": "lucky money",
        "ipa": "/ˈlʌki ˈmʌni/",
        "meaning": "tiền lì xì"
      },
      {
        "text": "peach blossom",
        "ipa": "/piːtʃ ˈblɒsəm/",
        "meaning": "hoa đào"
      },
      {
        "text": "new clothes",
        "ipa": "/njuː kləʊðz/",
        "meaning": "quần áo mới"
      },
      {
        "text": "decorate",
        "ipa": "/ˈdekəreɪt/",
        "meaning": "trang trí"
      },
      {
        "text": "fireworks",
        "ipa": "/ˈfaɪəwɜːks/",
        "meaning": "pháo hoa"
      }
    ],
    "sentences": [
      {
        "text": "What will you do at Tet?",
        "ipa": "/wɒt wɪl juː duː ət tet/",
        "meaning": "Bạn sẽ làm gì vào dịp Tết?"
      },
      {
        "text": "I'll decorate the house.",
        "ipa": "/aɪl ˈdekəreɪt ðə haʊs/",
        "meaning": "Mình sẽ trang trí nhà cửa."
      },
      {
        "text": "We'll watch fireworks.",
        "ipa": "/wiːl wɒtʃ ˈfaɪəwɜːks/",
        "meaning": "Chúng mình sẽ xem pháo hoa."
      },
      {
        "text": "I'll wear new clothes.",
        "ipa": "/aɪl weə njuː kləʊðz/",
        "meaning": "Mình sẽ mặc quần áo mới."
      },
      {
        "text": "Children get lucky money at Tet.",
        "ipa": "/ˈtʃɪldrən ɡet ˈlʌki ˈmʌni ət tet/",
        "meaning": "Trẻ em được nhận tiền lì xì vào dịp Tết."
      }
    ]
  },
  {
    "id": "en-5-unit-13",
    "grade": 5,
    "category": "unit",
    "no": 13,
    "title": "Unit 13: Our special days",
    "shortTitle": "Our special days",
    "titleVi": "Những ngày đặc biệt",
    "titleIpa": "/ˈjuːnɪt ˌθɜːˈtiːn ˈaʊə ˈspeʃl deɪz/",
    "words": [
      {
        "text": "Teachers' Day",
        "ipa": "/ˈtiːtʃəz deɪ/",
        "meaning": "Ngày Nhà giáo"
      },
      {
        "text": "Children's Day",
        "ipa": "/ˈtʃɪldrənz deɪ/",
        "meaning": "Ngày Thiếu nhi"
      },
      {
        "text": "party",
        "ipa": "/ˈpɑːti/",
        "meaning": "bữa tiệc"
      },
      {
        "text": "sing",
        "ipa": "/sɪŋ/",
        "meaning": "hát"
      },
      {
        "text": "dance",
        "ipa": "/dɑːns/",
        "meaning": "nhảy múa"
      },
      {
        "text": "flowers",
        "ipa": "/ˈflaʊəz/",
        "meaning": "hoa"
      }
    ],
    "sentences": [
      {
        "text": "What will you do on Teachers' Day?",
        "ipa": "/wɒt wɪl juː duː ɒn ˈtiːtʃəz deɪ/",
        "meaning": "Bạn sẽ làm gì vào Ngày Nhà giáo?"
      },
      {
        "text": "I'll give flowers to my teacher.",
        "ipa": "/aɪl ɡɪv ˈflaʊəz tə maɪ ˈtiːtʃə/",
        "meaning": "Mình sẽ tặng hoa cho thầy cô."
      },
      {
        "text": "What will you do on Children's Day?",
        "ipa": "/wɒt wɪl juː duː ɒn ˈtʃɪldrənz deɪ/",
        "meaning": "Bạn sẽ làm gì vào Ngày Thiếu nhi?"
      },
      {
        "text": "We'll sing and dance at the party.",
        "ipa": "/wiːl sɪŋ ənd dɑːns ət ðə ˈpɑːti/",
        "meaning": "Chúng mình sẽ hát và nhảy ở bữa tiệc."
      }
    ]
  },
  {
    "id": "en-5-unit-14",
    "grade": 5,
    "category": "unit",
    "no": 14,
    "title": "Unit 14: Staying healthy",
    "shortTitle": "Staying healthy",
    "titleVi": "Sống khỏe mạnh",
    "titleIpa": "/ˈjuːnɪt ˌfɔːˈtiːn ˈsteɪɪŋ ˈhelθi/",
    "words": [
      {
        "text": "healthy",
        "ipa": "/ˈhelθi/",
        "meaning": "khỏe mạnh"
      },
      {
        "text": "exercise",
        "ipa": "/ˈeksəsaɪz/",
        "meaning": "tập thể dục"
      },
      {
        "text": "vegetables",
        "ipa": "/ˈvedʒtəblz/",
        "meaning": "rau củ"
      },
      {
        "text": "fruit",
        "ipa": "/fruːt/",
        "meaning": "hoa quả"
      },
      {
        "text": "milk",
        "ipa": "/mɪlk/",
        "meaning": "sữa"
      },
      {
        "text": "twice a week",
        "ipa": "/twaɪs ə wiːk/",
        "meaning": "hai lần một tuần"
      }
    ],
    "sentences": [
      {
        "text": "What do you do to stay healthy?",
        "ipa": "/wɒt duː juː duː tə steɪ ˈhelθi/",
        "meaning": "Bạn làm gì để giữ sức khỏe?"
      },
      {
        "text": "I do morning exercise.",
        "ipa": "/aɪ duː ˈmɔːnɪŋ ˈeksəsaɪz/",
        "meaning": "Mình tập thể dục buổi sáng."
      },
      {
        "text": "How often do you eat vegetables?",
        "ipa": "/haʊ ˈɒfn duː juː iːt ˈvedʒtəblz/",
        "meaning": "Bạn có thường ăn rau không?"
      },
      {
        "text": "I eat them every day.",
        "ipa": "/aɪ iːt ðem ˈevri deɪ/",
        "meaning": "Mình ăn rau mỗi ngày."
      },
      {
        "text": "I go swimming twice a week.",
        "ipa": "/aɪ ɡəʊ ˈswɪmɪŋ twaɪs ə wiːk/",
        "meaning": "Mình đi bơi hai lần một tuần."
      }
    ]
  },
  {
    "id": "en-5-unit-15",
    "grade": 5,
    "category": "unit",
    "no": 15,
    "title": "Unit 15: Our health",
    "shortTitle": "Our health",
    "titleVi": "Sức khỏe của chúng mình",
    "titleIpa": "/ˈjuːnɪt ˌfɪfˈtiːn ˈaʊə helθ/",
    "words": [
      {
        "text": "fever",
        "ipa": "/ˈfiːvə(r)/",
        "meaning": "sốt"
      },
      {
        "text": "headache",
        "ipa": "/ˈhedeɪk/",
        "meaning": "đau đầu"
      },
      {
        "text": "toothache",
        "ipa": "/ˈtuːθeɪk/",
        "meaning": "đau răng"
      },
      {
        "text": "sore throat",
        "ipa": "/ˌsɔː ˈθrəʊt/",
        "meaning": "đau họng"
      },
      {
        "text": "cold",
        "ipa": "/kəʊld/",
        "meaning": "cảm lạnh"
      },
      {
        "text": "dentist",
        "ipa": "/ˈdentɪst/",
        "meaning": "nha sĩ"
      }
    ],
    "sentences": [
      {
        "text": "What's the matter with you?",
        "ipa": "/wɒts ðə ˈmætə wɪð juː/",
        "meaning": "Bạn bị làm sao vậy?"
      },
      {
        "text": "I have a toothache.",
        "ipa": "/aɪ hæv ə ˈtuːθeɪk/",
        "meaning": "Mình bị đau răng."
      },
      {
        "text": "You should go to the dentist.",
        "ipa": "/juː ʃʊd ɡəʊ tə ðə ˈdentɪst/",
        "meaning": "Bạn nên đi khám nha sĩ."
      },
      {
        "text": "You shouldn't eat a lot of sweets.",
        "ipa": "/juː ˈʃʊdnt iːt ə lɒt əv swiːts/",
        "meaning": "Bạn không nên ăn nhiều kẹo."
      }
    ]
  },
  {
    "id": "en-5-unit-16",
    "grade": 5,
    "category": "unit",
    "no": 16,
    "title": "Unit 16: Seasons and the weather",
    "shortTitle": "Seasons and the weather",
    "titleVi": "Các mùa và thời tiết",
    "titleIpa": "/ˈjuːnɪt ˌsɪksˈtiːn ˈsiːznz ənd ðə ˈweðə/",
    "words": [
      {
        "text": "spring",
        "ipa": "/sprɪŋ/",
        "meaning": "mùa xuân"
      },
      {
        "text": "summer",
        "ipa": "/ˈsʌmə(r)/",
        "meaning": "mùa hè"
      },
      {
        "text": "autumn",
        "ipa": "/ˈɔːtəm/",
        "meaning": "mùa thu"
      },
      {
        "text": "winter",
        "ipa": "/ˈwɪntə(r)/",
        "meaning": "mùa đông"
      },
      {
        "text": "warm",
        "ipa": "/wɔːm/",
        "meaning": "ấm áp"
      },
      {
        "text": "cool",
        "ipa": "/kuːl/",
        "meaning": "mát mẻ"
      },
      {
        "text": "windy",
        "ipa": "/ˈwɪndi/",
        "meaning": "có gió"
      }
    ],
    "sentences": [
      {
        "text": "What's the weather like in summer?",
        "ipa": "/wɒts ðə ˈweðə laɪk ɪn ˈsʌmə/",
        "meaning": "Thời tiết mùa hè như thế nào?"
      },
      {
        "text": "It's hot and sunny.",
        "ipa": "/ɪts hɒt ənd ˈsʌni/",
        "meaning": "Trời nóng và nắng."
      },
      {
        "text": "What's your favourite season?",
        "ipa": "/wɒts jɔː ˈfeɪvərɪt ˈsiːzn/",
        "meaning": "Mùa yêu thích của bạn là mùa nào?"
      },
      {
        "text": "I like autumn because it's cool.",
        "ipa": "/aɪ laɪk ˈɔːtəm bɪˈkɒz ɪts kuːl/",
        "meaning": "Mình thích mùa thu vì trời mát."
      }
    ]
  },
  {
    "id": "en-5-unit-17",
    "grade": 5,
    "category": "unit",
    "no": 17,
    "title": "Unit 17: Stories for children",
    "shortTitle": "Stories for children",
    "titleVi": "Truyện cho thiếu nhi",
    "titleIpa": "/ˈjuːnɪt ˌsevnˈtiːn ˈstɔːriz fə ˈtʃɪldrən/",
    "words": [
      {
        "text": "story",
        "ipa": "/ˈstɔːri/",
        "meaning": "câu chuyện"
      },
      {
        "text": "fox",
        "ipa": "/fɒks/",
        "meaning": "con cáo"
      },
      {
        "text": "crow",
        "ipa": "/krəʊ/",
        "meaning": "con quạ"
      },
      {
        "text": "character",
        "ipa": "/ˈkærəktə(r)/",
        "meaning": "nhân vật"
      },
      {
        "text": "kind",
        "ipa": "/kaɪnd/",
        "meaning": "tốt bụng"
      },
      {
        "text": "clever",
        "ipa": "/ˈklevə(r)/",
        "meaning": "thông minh"
      }
    ],
    "sentences": [
      {
        "text": "What are you reading?",
        "ipa": "/wɒt ɑː juː ˈriːdɪŋ/",
        "meaning": "Bạn đang đọc gì vậy?"
      },
      {
        "text": "I'm reading a story for children.",
        "ipa": "/aɪm ˈriːdɪŋ ə ˈstɔːri fə ˈtʃɪldrən/",
        "meaning": "Mình đang đọc một câu chuyện thiếu nhi."
      },
      {
        "text": "What do you think of the fox?",
        "ipa": "/wɒt duː juː θɪŋk əv ðə fɒks/",
        "meaning": "Bạn nghĩ gì về con cáo?"
      },
      {
        "text": "I think he's clever.",
        "ipa": "/aɪ θɪŋk hiːz ˈklevə/",
        "meaning": "Mình nghĩ nó thông minh."
      },
      {
        "text": "The main character is very kind.",
        "ipa": "/ðə meɪn ˈkærəktər ɪz ˈveri kaɪnd/",
        "meaning": "Nhân vật chính rất tốt bụng."
      }
    ]
  },
  {
    "id": "en-5-unit-18",
    "grade": 5,
    "category": "unit",
    "no": 18,
    "title": "Unit 18: Means of transport",
    "shortTitle": "Means of transport",
    "titleVi": "Phương tiện giao thông",
    "titleIpa": "/ˈjuːnɪt ˌeɪˈtiːn miːnz əv ˈtrænspɔːt/",
    "words": [
      {
        "text": "bus",
        "ipa": "/bʌs/",
        "meaning": "xe buýt"
      },
      {
        "text": "taxi",
        "ipa": "/ˈtæksi/",
        "meaning": "xe taxi"
      },
      {
        "text": "train",
        "ipa": "/treɪn/",
        "meaning": "tàu hỏa"
      },
      {
        "text": "plane",
        "ipa": "/pleɪn/",
        "meaning": "máy bay"
      },
      {
        "text": "underground",
        "ipa": "/ˈʌndəɡraʊnd/",
        "meaning": "tàu điện ngầm"
      },
      {
        "text": "motorbike",
        "ipa": "/ˈməʊtəbaɪk/",
        "meaning": "xe máy"
      }
    ],
    "sentences": [
      {
        "text": "How can I get to the zoo?",
        "ipa": "/haʊ kæn aɪ ɡet tə ðə zuː/",
        "meaning": "Mình có thể đến sở thú bằng cách nào?"
      },
      {
        "text": "You can go by bus.",
        "ipa": "/juː kæn ɡəʊ baɪ bʌs/",
        "meaning": "Bạn có thể đi bằng xe buýt."
      },
      {
        "text": "How do you go to school?",
        "ipa": "/haʊ duː juː ɡəʊ tə skuːl/",
        "meaning": "Bạn đi học bằng phương tiện gì?"
      },
      {
        "text": "I go to school by bike.",
        "ipa": "/aɪ ɡəʊ tə skuːl baɪ baɪk/",
        "meaning": "Mình đi học bằng xe đạp."
      },
      {
        "text": "My uncle goes to work by underground.",
        "ipa": "/maɪ ˈʌŋkl ɡəʊz tə wɜːk baɪ ˈʌndəɡraʊnd/",
        "meaning": "Chú mình đi làm bằng tàu điện ngầm."
      }
    ]
  },
  {
    "id": "en-5-unit-19",
    "grade": 5,
    "category": "unit",
    "no": 19,
    "title": "Unit 19: Places of interest",
    "shortTitle": "Places of interest",
    "titleVi": "Danh lam thắng cảnh",
    "titleIpa": "/ˈjuːnɪt ˌnaɪnˈtiːn ˈpleɪsɪz əv ˈɪntrəst/",
    "words": [
      {
        "text": "museum",
        "ipa": "/mjuˈziːəm/",
        "meaning": "bảo tàng"
      },
      {
        "text": "pagoda",
        "ipa": "/pəˈɡəʊdə/",
        "meaning": "ngôi chùa"
      },
      {
        "text": "temple",
        "ipa": "/ˈtempl/",
        "meaning": "ngôi đền"
      },
      {
        "text": "park",
        "ipa": "/pɑːk/",
        "meaning": "công viên"
      },
      {
        "text": "bridge",
        "ipa": "/brɪdʒ/",
        "meaning": "cây cầu"
      },
      {
        "text": "beautiful",
        "ipa": "/ˈbjuːtɪfl/",
        "meaning": "đẹp"
      }
    ],
    "sentences": [
      {
        "text": "Which place would you like to visit?",
        "ipa": "/wɪtʃ pleɪs wʊd juː laɪk tə ˈvɪzɪt/",
        "meaning": "Bạn muốn đến thăm nơi nào?"
      },
      {
        "text": "I'd like to visit the museum.",
        "ipa": "/aɪd laɪk tə ˈvɪzɪt ðə mjuˈziːəm/",
        "meaning": "Mình muốn đến thăm bảo tàng."
      },
      {
        "text": "What do you think of One Pillar Pagoda?",
        "ipa": "/wɒt duː juː θɪŋk əv wʌn ˈpɪlə pəˈɡəʊdə/",
        "meaning": "Bạn nghĩ gì về chùa Một Cột?"
      },
      {
        "text": "It's more beautiful than I expected.",
        "ipa": "/ɪts mɔː ˈbjuːtɪfl ðən aɪ ɪkˈspektɪd/",
        "meaning": "Nó đẹp hơn mình tưởng."
      }
    ]
  },
  {
    "id": "en-5-unit-20",
    "grade": 5,
    "category": "unit",
    "no": 20,
    "title": "Unit 20: Our summer holidays",
    "shortTitle": "Our summer holidays",
    "titleVi": "Kì nghỉ hè của chúng mình",
    "titleIpa": "/ˈjuːnɪt ˈtwenti ˈaʊə ˈsʌmə ˈhɒlədeɪz/",
    "words": [
      {
        "text": "summer",
        "ipa": "/ˈsʌmə(r)/",
        "meaning": "mùa hè"
      },
      {
        "text": "holiday",
        "ipa": "/ˈhɒlədeɪ/",
        "meaning": "kì nghỉ"
      },
      {
        "text": "beach",
        "ipa": "/biːtʃ/",
        "meaning": "bãi biển"
      },
      {
        "text": "camping",
        "ipa": "/ˈkæmpɪŋ/",
        "meaning": "cắm trại"
      },
      {
        "text": "swim",
        "ipa": "/swɪm/",
        "meaning": "bơi"
      },
      {
        "text": "build sandcastles",
        "ipa": "/bɪld ˈsændkɑːslz/",
        "meaning": "xây lâu đài cát"
      }
    ],
    "sentences": [
      {
        "text": "Where will you go this summer?",
        "ipa": "/weə wɪl juː ɡəʊ ðɪs ˈsʌmə/",
        "meaning": "Hè này bạn sẽ đi đâu?"
      },
      {
        "text": "I'll go to the beach.",
        "ipa": "/aɪl ɡəʊ tə ðə biːtʃ/",
        "meaning": "Mình sẽ đi biển."
      },
      {
        "text": "What will you do there?",
        "ipa": "/wɒt wɪl juː duː ðeə/",
        "meaning": "Bạn sẽ làm gì ở đó?"
      },
      {
        "text": "I'll swim and build sandcastles.",
        "ipa": "/aɪl swɪm ənd bɪld ˈsændkɑːslz/",
        "meaning": "Mình sẽ bơi và xây lâu đài cát."
      },
      {
        "text": "We'll go camping in the mountains.",
        "ipa": "/wiːl ɡəʊ ˈkæmpɪŋ ɪn ðə ˈmaʊntənz/",
        "meaning": "Chúng mình sẽ đi cắm trại trên núi."
      }
    ]
  },
  {
    "id": "en-5-grammar-1",
    "grade": 5,
    "category": "grammar",
    "no": 1,
    "title": "Present simple: live / lives",
    "shortTitle": "Present simple: live / lives",
    "titleVi": "Thì hiện tại đơn",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I / You / We / They + live.",
      "He / She / It + lives (thêm s)."
    ],
    "concept": [
      "Thì hiện tại đơn dùng để nói về sự thật hoặc việc diễn ra thường xuyên, ví dụ mình sống ở đâu.",
      "Khi chủ ngữ là he / she / it, động từ thêm \"s\": live -> lives."
    ],
    "examples": [
      {
        "text": "I live in the city.",
        "ipa": "/aɪ lɪv ɪn ðə ˈsɪti/",
        "meaning": "Mình sống ở thành phố."
      },
      {
        "text": "She lives in a village.",
        "ipa": "/ʃiː lɪvz ɪn ə ˈvɪlɪdʒ/",
        "meaning": "Cô ấy sống ở một ngôi làng."
      },
      {
        "text": "They live in a flat.",
        "ipa": "/ðeɪ lɪv ɪn ə flæt/",
        "meaning": "Họ sống trong một căn hộ."
      },
      {
        "text": "He lives in the countryside.",
        "ipa": "/hiː lɪvz ɪn ðə ˈkʌntrisaɪd/",
        "meaning": "Cậu ấy sống ở nông thôn."
      }
    ]
  },
  {
    "id": "en-5-grammar-2",
    "grade": 5,
    "category": "grammar",
    "no": 2,
    "title": "Yes / No questions: Do / Does",
    "shortTitle": "Yes / No questions: Do / Does",
    "titleVi": "Câu hỏi Có / Không",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Do + I / you / we / they + V?",
      "Does + he / she / it + V?",
      "Trả lời: Yes, I do. / No, I don't."
    ],
    "concept": [
      "Câu hỏi Có / Không là câu hỏi chỉ cần trả lời \"Yes\" hoặc \"No\".",
      "Đặt \"Do\" hoặc \"Does\" lên đầu câu; khi đó động từ chính giữ nguyên, không thêm s."
    ],
    "examples": [
      {
        "text": "Do you live in this house?",
        "ipa": "/duː juː lɪv ɪn ðɪs haʊs/",
        "meaning": "Bạn có sống trong ngôi nhà này không?"
      },
      {
        "text": "Yes, I do.",
        "ipa": "/jes, aɪ duː/",
        "meaning": "Có."
      },
      {
        "text": "Does she like English?",
        "ipa": "/dʌz ʃiː laɪk ˈɪŋɡlɪʃ/",
        "meaning": "Cô ấy có thích tiếng Anh không?"
      },
      {
        "text": "No, she doesn't.",
        "ipa": "/nəʊ, ʃiː ˈdʌznt/",
        "meaning": "Không, cô ấy không thích."
      }
    ]
  },
  {
    "id": "en-5-grammar-3",
    "grade": 5,
    "category": "grammar",
    "no": 3,
    "title": "Wh-questions: What / Where / Who",
    "shortTitle": "Wh-questions: What / Where / Who",
    "titleVi": "Câu hỏi có từ để hỏi",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "What = cái gì.",
      "Where = ở đâu.",
      "Who = ai."
    ],
    "concept": [
      "Câu hỏi có từ để hỏi dùng để hỏi thông tin cụ thể, không trả lời bằng Yes / No.",
      "Từ để hỏi (What, Where, Who...) luôn đứng ở đầu câu."
    ],
    "examples": [
      {
        "text": "What's your favourite food?",
        "ipa": "/wɒts jɔː ˈfeɪvərɪt fuːd/",
        "meaning": "Món ăn yêu thích của bạn là gì?"
      },
      {
        "text": "Where do you live?",
        "ipa": "/weə duː juː lɪv/",
        "meaning": "Bạn sống ở đâu?"
      },
      {
        "text": "Who is your best friend?",
        "ipa": "/huː ɪz jɔː best frend/",
        "meaning": "Bạn thân nhất của bạn là ai?"
      },
      {
        "text": "What nationality is he?",
        "ipa": "/wɒt ˌnæʃəˈnæləti ɪz hiː/",
        "meaning": "Cậu ấy là người nước nào?"
      }
    ]
  },
  {
    "id": "en-5-grammar-4",
    "grade": 5,
    "category": "grammar",
    "no": 4,
    "title": "What do you do in your free time?",
    "shortTitle": "What do you do in your free time?",
    "titleVi": "Thì hiện tại đơn: thói quen",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "What do you do ...? – I + V.",
      "What does he / she do ...? – He / She + V-s / V-es."
    ],
    "concept": [
      "Câu hỏi này dùng để hỏi ai đó thường làm gì khi rảnh rỗi.",
      "Câu trả lời dùng thì hiện tại đơn vì đó là thói quen."
    ],
    "examples": [
      {
        "text": "What do you do at the weekend?",
        "ipa": "/wɒt duː juː duː ət ðə ˌwiːkˈend/",
        "meaning": "Bạn làm gì vào cuối tuần?"
      },
      {
        "text": "I go swimming.",
        "ipa": "/aɪ ɡəʊ ˈswɪmɪŋ/",
        "meaning": "Mình đi bơi."
      },
      {
        "text": "What does she do in her free time?",
        "ipa": "/wɒt dʌz ʃiː duː ɪn hɜː ˌfriː ˈtaɪm/",
        "meaning": "Cô ấy làm gì lúc rảnh?"
      },
      {
        "text": "She watches TV.",
        "ipa": "/ʃiː ˈwɒtʃɪz ˌtiːˈviː/",
        "meaning": "Cô ấy xem tivi."
      }
    ]
  },
  {
    "id": "en-5-grammar-5",
    "grade": 5,
    "category": "grammar",
    "no": 5,
    "title": "would like to",
    "shortTitle": "would like to",
    "titleVi": "Muốn làm gì",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I'd like to + V = Mình muốn ...",
      "I'd = I would."
    ],
    "concept": [
      "\"would like to\" dùng để nói một cách lịch sự về điều mình muốn làm hoặc muốn trở thành.",
      "Sau \"would like to\" là động từ nguyên mẫu."
    ],
    "examples": [
      {
        "text": "What would you like to be?",
        "ipa": "/wɒt wʊd juː laɪk tə biː/",
        "meaning": "Bạn muốn trở thành gì?"
      },
      {
        "text": "I'd like to be a doctor.",
        "ipa": "/aɪd laɪk tə biː ə ˈdɒktə/",
        "meaning": "Mình muốn trở thành bác sĩ."
      },
      {
        "text": "Why would you like to be a teacher?",
        "ipa": "/waɪ wʊd juː laɪk tə biː ə ˈtiːtʃə/",
        "meaning": "Tại sao bạn muốn làm giáo viên?"
      },
      {
        "text": "Because I'd like to teach children.",
        "ipa": "/bɪˈkɒz aɪd laɪk tə tiːtʃ ˈtʃɪldrən/",
        "meaning": "Vì mình muốn dạy trẻ em."
      }
    ]
  },
  {
    "id": "en-5-grammar-6",
    "grade": 5,
    "category": "grammar",
    "no": 6,
    "title": "Ordinal numbers: first, second, third",
    "shortTitle": "Ordinal numbers: first, second, third",
    "titleVi": "Số thứ tự",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "first (thứ nhất), second (thứ hai), third (thứ ba), fourth (thứ tư).",
      "on the + số thứ tự + floor: ở tầng ..."
    ],
    "concept": [
      "Số thứ tự cho biết vị trí, thứ hạng của một vật: thứ nhất, thứ hai, thứ ba...",
      "Thường dùng để nói tầng của tòa nhà, ngày trong tháng hoặc thứ hạng."
    ],
    "examples": [
      {
        "text": "Where's the music room?",
        "ipa": "/weəz ðə ˈmjuːzɪk ruːm/",
        "meaning": "Phòng âm nhạc ở đâu?"
      },
      {
        "text": "It's on the first floor.",
        "ipa": "/ɪts ɒn ðə fɜːst flɔː/",
        "meaning": "Nó ở tầng một."
      },
      {
        "text": "The library is on the second floor.",
        "ipa": "/ðə ˈlaɪbrəri ɪz ɒn ðə ˈsekənd flɔː/",
        "meaning": "Thư viện ở tầng hai."
      },
      {
        "text": "The gym is on the third floor.",
        "ipa": "/ðə dʒɪm ɪz ɒn ðə θɜːd flɔː/",
        "meaning": "Phòng thể dục ở tầng ba."
      }
    ]
  },
  {
    "id": "en-5-grammar-7",
    "grade": 5,
    "category": "grammar",
    "no": 7,
    "title": "Why ...? – Because ...",
    "shortTitle": "Why ...? – Because ...",
    "titleVi": "Hỏi lý do",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Why = tại sao.",
      "Because = bởi vì."
    ],
    "concept": [
      "\"Why\" dùng để hỏi lý do (tại sao).",
      "Khi trả lời, bắt đầu bằng \"Because\" (bởi vì) rồi nêu lý do."
    ],
    "examples": [
      {
        "text": "Why do you like English?",
        "ipa": "/waɪ duː juː laɪk ˈɪŋɡlɪʃ/",
        "meaning": "Tại sao bạn thích tiếng Anh?"
      },
      {
        "text": "Because it's interesting.",
        "ipa": "/bɪˈkɒz ɪts ˈɪntrəstɪŋ/",
        "meaning": "Vì nó thú vị."
      },
      {
        "text": "Why does he like Maths?",
        "ipa": "/waɪ dʌz hiː laɪk mæθs/",
        "meaning": "Tại sao cậu ấy thích môn Toán?"
      },
      {
        "text": "Because he likes numbers.",
        "ipa": "/bɪˈkɒz hiː laɪks ˈnʌmbəz/",
        "meaning": "Vì cậu ấy thích những con số."
      }
    ]
  },
  {
    "id": "en-5-grammar-8",
    "grade": 5,
    "category": "grammar",
    "no": 8,
    "title": "Whose ...? – Possessive 's",
    "shortTitle": "Whose ...? – Possessive 's",
    "titleVi": "Sở hữu cách",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Whose + đồ vật + is this? = ... này của ai?",
      "Tên + 's = của ai đó: Mai's = của Mai."
    ],
    "concept": [
      "\"Whose\" dùng để hỏi một đồ vật là của ai.",
      "Thêm \"'s\" sau tên người để chỉ đồ vật thuộc về người đó: Mai's pen = cái bút của Mai."
    ],
    "examples": [
      {
        "text": "Whose pen is this?",
        "ipa": "/huːz pen ɪz ðɪs/",
        "meaning": "Cái bút này của ai?"
      },
      {
        "text": "It's Mai's.",
        "ipa": "/ɪts maɪz/",
        "meaning": "Nó là của Mai."
      },
      {
        "text": "Whose books are these?",
        "ipa": "/huːz bʊks ɑː ðiːz/",
        "meaning": "Những quyển sách này của ai?"
      },
      {
        "text": "They're Tom's.",
        "ipa": "/ðeə tɒmz/",
        "meaning": "Chúng là của Tom."
      }
    ]
  },
  {
    "id": "en-5-grammar-9",
    "grade": 5,
    "category": "grammar",
    "no": 9,
    "title": "Past simple: was / were",
    "shortTitle": "Past simple: was / were",
    "titleVi": "Thì quá khứ đơn của to be",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "I / He / She / It + was.",
      "You / We / They + were."
    ],
    "concept": [
      "\"was / were\" là dạng quá khứ của động từ \"to be\", dùng để nói ai đó đã ở đâu hoặc đã như thế nào trong quá khứ."
    ],
    "examples": [
      {
        "text": "Where were you yesterday?",
        "ipa": "/weə wɜː juː ˈjestədeɪ/",
        "meaning": "Hôm qua bạn ở đâu?"
      },
      {
        "text": "I was at home.",
        "ipa": "/aɪ wəz ət həʊm/",
        "meaning": "Mình ở nhà."
      },
      {
        "text": "She was at the zoo.",
        "ipa": "/ʃiː wəz ət ðə zuː/",
        "meaning": "Cô ấy ở sở thú."
      },
      {
        "text": "They were at the beach.",
        "ipa": "/ðeɪ wɜːr ət ðə biːtʃ/",
        "meaning": "Họ ở bãi biển."
      }
    ]
  },
  {
    "id": "en-5-grammar-10",
    "grade": 5,
    "category": "grammar",
    "no": 10,
    "title": "Past simple: regular verbs",
    "shortTitle": "Past simple: regular verbs",
    "titleVi": "Thì quá khứ đơn: động từ có quy tắc",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "V + ed: play → played, watch → watched.",
      "Câu hỏi: Did + S + V? – Yes, I did. / No, I didn't."
    ],
    "concept": [
      "Thì quá khứ đơn dùng để kể về việc đã xảy ra và kết thúc trong quá khứ.",
      "Với động từ có quy tắc, chỉ cần thêm \"ed\" vào cuối động từ."
    ],
    "examples": [
      {
        "text": "I played football yesterday.",
        "ipa": "/aɪ pleɪd ˈfʊtbɔːl ˈjestədeɪ/",
        "meaning": "Hôm qua mình đã chơi bóng đá."
      },
      {
        "text": "We watched a film.",
        "ipa": "/wiː wɒtʃt ə fɪlm/",
        "meaning": "Chúng mình đã xem một bộ phim."
      },
      {
        "text": "Did you visit the museum?",
        "ipa": "/dɪd juː ˈvɪzɪt ðə mjuˈziːəm/",
        "meaning": "Bạn đã đến thăm bảo tàng chưa?"
      },
      {
        "text": "Yes, I did.",
        "ipa": "/jes, aɪ dɪd/",
        "meaning": "Có, mình đã đến."
      }
    ]
  },
  {
    "id": "en-5-grammar-11",
    "grade": 5,
    "category": "grammar",
    "no": 11,
    "title": "Past simple: irregular verbs",
    "shortTitle": "Past simple: irregular verbs",
    "titleVi": "Thì quá khứ đơn: động từ bất quy tắc",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "go → went, do → did, have → had.",
      "eat → ate, see → saw."
    ],
    "concept": [
      "Động từ bất quy tắc khi chuyển sang quá khứ không thêm \"ed\" mà đổi thành từ khác.",
      "Cần học thuộc từng từ: go -> went, see -> saw..."
    ],
    "examples": [
      {
        "text": "We went to the beach.",
        "ipa": "/wiː went tə ðə biːtʃ/",
        "meaning": "Chúng mình đã đi biển."
      },
      {
        "text": "I had a lot of fun.",
        "ipa": "/aɪ hæd ə lɒt əv fʌn/",
        "meaning": "Mình đã rất vui."
      },
      {
        "text": "She saw a big elephant.",
        "ipa": "/ʃiː sɔː ə bɪɡ ˈelɪfənt/",
        "meaning": "Cô ấy đã nhìn thấy một con voi lớn."
      },
      {
        "text": "What did you do there?",
        "ipa": "/wɒt dɪd juː duː ðeə/",
        "meaning": "Bạn đã làm gì ở đó?"
      }
    ]
  },
  {
    "id": "en-5-grammar-12",
    "grade": 5,
    "category": "grammar",
    "no": 12,
    "title": "Future: will",
    "shortTitle": "Future: will",
    "titleVi": "Thì tương lai đơn",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "S + will + V = sẽ làm gì.",
      "I'll = I will; won't = will not."
    ],
    "concept": [
      "Thì tương lai đơn dùng để nói về việc sẽ làm trong tương lai.",
      "Dùng \"will\" + động từ nguyên mẫu."
    ],
    "examples": [
      {
        "text": "What will you do at Tet?",
        "ipa": "/wɒt wɪl juː duː ət tet/",
        "meaning": "Bạn sẽ làm gì vào dịp Tết?"
      },
      {
        "text": "I'll visit my grandparents.",
        "ipa": "/aɪl ˈvɪzɪt maɪ ˈɡrænpeərənts/",
        "meaning": "Mình sẽ đi thăm ông bà."
      },
      {
        "text": "We'll go to the beach this summer.",
        "ipa": "/wiːl ɡəʊ tə ðə biːtʃ ðɪs ˈsʌmə/",
        "meaning": "Hè này chúng mình sẽ đi biển."
      },
      {
        "text": "I won't stay at home.",
        "ipa": "/aɪ wəʊnt steɪ ət həʊm/",
        "meaning": "Mình sẽ không ở nhà."
      }
    ]
  },
  {
    "id": "en-5-grammar-13",
    "grade": 5,
    "category": "grammar",
    "no": 13,
    "title": "How often ...? – Adverbs of frequency",
    "shortTitle": "How often ...? – Adverbs of frequency",
    "titleVi": "Trạng từ chỉ tần suất",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "always (luôn luôn), usually (thường xuyên), often (thường), sometimes (thỉnh thoảng), never (không bao giờ).",
      "once / twice / three times a week: một / hai / ba lần một tuần."
    ],
    "concept": [
      "\"How often\" dùng để hỏi ai đó làm một việc thường xuyên đến mức nào.",
      "Trạng từ chỉ tần suất (always, often, never...) thường đứng trước động từ chính."
    ],
    "examples": [
      {
        "text": "How often do you play sports?",
        "ipa": "/haʊ ˈɒfn duː juː pleɪ spɔːts/",
        "meaning": "Bạn có thường chơi thể thao không?"
      },
      {
        "text": "I play sports twice a week.",
        "ipa": "/aɪ pleɪ spɔːts twaɪs ə wiːk/",
        "meaning": "Mình chơi thể thao hai lần một tuần."
      },
      {
        "text": "I always brush my teeth.",
        "ipa": "/aɪ ˈɔːlweɪz brʌʃ maɪ tiːθ/",
        "meaning": "Mình luôn đánh răng."
      },
      {
        "text": "She never eats fast food.",
        "ipa": "/ʃiː ˈnevər iːts ˌfɑːst ˈfuːd/",
        "meaning": "Cô ấy không bao giờ ăn đồ ăn nhanh."
      }
    ]
  },
  {
    "id": "en-5-grammar-14",
    "grade": 5,
    "category": "grammar",
    "no": 14,
    "title": "should / shouldn't",
    "shortTitle": "should / shouldn't",
    "titleVi": "Nên / không nên",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "You should + V = Bạn nên ...",
      "You shouldn't + V = Bạn không nên ..."
    ],
    "concept": [
      "\"should\" dùng để khuyên ai đó nên làm gì; \"shouldn't\" để khuyên không nên làm gì.",
      "Sau should / shouldn't là động từ nguyên mẫu."
    ],
    "examples": [
      {
        "text": "You should see a doctor.",
        "ipa": "/juː ʃʊd siː ə ˈdɒktə/",
        "meaning": "Bạn nên đi khám bác sĩ."
      },
      {
        "text": "You should take a rest.",
        "ipa": "/juː ʃʊd teɪk ə rest/",
        "meaning": "Bạn nên nghỉ ngơi."
      },
      {
        "text": "You shouldn't eat too many sweets.",
        "ipa": "/juː ˈʃʊdnt iːt tuː ˈmeni swiːts/",
        "meaning": "Bạn không nên ăn quá nhiều kẹo."
      },
      {
        "text": "You shouldn't go to bed late.",
        "ipa": "/juː ˈʃʊdnt ɡəʊ tə bed leɪt/",
        "meaning": "Bạn không nên đi ngủ muộn."
      }
    ]
  },
  {
    "id": "en-5-grammar-15",
    "grade": 5,
    "category": "grammar",
    "no": 15,
    "title": "Comparatives",
    "shortTitle": "Comparatives",
    "titleVi": "So sánh hơn",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Tính từ ngắn + er + than: bigger than.",
      "more + tính từ dài + than: more beautiful than."
    ],
    "concept": [
      "So sánh hơn dùng để so sánh hai người hoặc hai vật.",
      "Tính từ ngắn thêm \"er\"; tính từ dài thêm \"more\" ở phía trước; sau đó dùng \"than\"."
    ],
    "examples": [
      {
        "text": "The city is bigger than the village.",
        "ipa": "/ðə ˈsɪti ɪz ˈbɪɡə ðən ðə ˈvɪlɪdʒ/",
        "meaning": "Thành phố lớn hơn ngôi làng."
      },
      {
        "text": "A plane is faster than a train.",
        "ipa": "/ə pleɪn ɪz ˈfɑːstə ðən ə treɪn/",
        "meaning": "Máy bay nhanh hơn tàu hỏa."
      },
      {
        "text": "This park is more beautiful than that one.",
        "ipa": "/ðɪs pɑːk ɪz mɔː ˈbjuːtɪfl ðən ðæt wʌn/",
        "meaning": "Công viên này đẹp hơn công viên kia."
      }
    ]
  },
  {
    "id": "en-5-grammar-16",
    "grade": 5,
    "category": "grammar",
    "no": 16,
    "title": "Past simple questions: Did you ...?",
    "shortTitle": "Past simple questions: Did you ...?",
    "titleVi": "Câu hỏi ở quá khứ",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Did + chủ ngữ + động từ nguyên mẫu ...?",
      "Trả lời: Yes, I did. / No, I didn't."
    ],
    "concept": [
      "Câu hỏi Có / Không ở quá khứ bắt đầu bằng \"Did\"; động từ chính trở về dạng nguyên mẫu."
    ],
    "examples": [
      {
        "text": "Did you go to the zoo?",
        "ipa": "/dɪd juː ɡəʊ tə ðə zuː/",
        "meaning": "Bạn đã đi sở thú phải không?"
      },
      {
        "text": "Yes, I did.",
        "ipa": "/jes, aɪ dɪd/",
        "meaning": "Đúng vậy."
      },
      {
        "text": "Did she visit her grandparents?",
        "ipa": "/dɪd ʃiː ˈvɪzɪt hɜː ˈɡrænpeərənts/",
        "meaning": "Bạn ấy đã đi thăm ông bà phải không?"
      },
      {
        "text": "No, she didn't.",
        "ipa": "/nəʊ, ʃiː ˈdɪdnt/",
        "meaning": "Không phải."
      }
    ]
  },
  {
    "id": "en-5-grammar-17",
    "grade": 5,
    "category": "grammar",
    "no": 17,
    "title": "Where did you go?",
    "shortTitle": "Where did you go?",
    "titleVi": "Bạn đã đi đâu?",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: Where did you go + thời gian?",
      "Trả lời: I went to + nơi chốn."
    ],
    "concept": [
      "Dùng \"Where did you go?\" để hỏi ai đó đã đi đâu; trả lời bằng \"I went to ...\"."
    ],
    "examples": [
      {
        "text": "Where did you go last summer?",
        "ipa": "/weə dɪd juː ɡəʊ lɑːst ˈsʌmə/",
        "meaning": "Mùa hè năm ngoái bạn đã đi đâu?"
      },
      {
        "text": "I went to Ha Long Bay.",
        "ipa": "/aɪ went tə hɑː lɒŋ beɪ/",
        "meaning": "Mình đã đi vịnh Hạ Long."
      },
      {
        "text": "How did you get there?",
        "ipa": "/haʊ dɪd juː ɡet ðeə/",
        "meaning": "Bạn đã đến đó bằng gì?"
      },
      {
        "text": "I went there by coach.",
        "ipa": "/aɪ went ðeə baɪ kəʊtʃ/",
        "meaning": "Mình đến đó bằng xe khách."
      }
    ]
  },
  {
    "id": "en-5-grammar-18",
    "grade": 5,
    "category": "grammar",
    "no": 18,
    "title": "What's the matter?",
    "shortTitle": "What's the matter?",
    "titleVi": "Hỏi về sức khỏe",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: What's the matter with you?",
      "Trả lời: I have a + bệnh (headache, toothache, fever...)."
    ],
    "concept": [
      "Dùng câu này để hỏi thăm khi ai đó bị ốm, bị đau; trả lời bằng \"I have a / an ...\"."
    ],
    "examples": [
      {
        "text": "What's the matter with you?",
        "ipa": "/wɒts ðə ˈmætə wɪð juː/",
        "meaning": "Bạn bị làm sao vậy?"
      },
      {
        "text": "I have a headache.",
        "ipa": "/aɪ hæv ə ˈhedeɪk/",
        "meaning": "Mình bị đau đầu."
      },
      {
        "text": "I have a toothache.",
        "ipa": "/aɪ hæv ə ˈtuːθeɪk/",
        "meaning": "Mình bị đau răng."
      },
      {
        "text": "She has a fever.",
        "ipa": "/ʃiː hæz ə ˈfiːvə/",
        "meaning": "Bạn ấy bị sốt."
      }
    ]
  },
  {
    "id": "en-5-grammar-19",
    "grade": 5,
    "category": "grammar",
    "no": 19,
    "title": "How do you go to school?",
    "shortTitle": "How do you go to school?",
    "titleVi": "Phương tiện đi lại",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: How do you go to + nơi chốn?",
      "Trả lời: By + phương tiện (by bus, by bike) / On foot (đi bộ)."
    ],
    "concept": [
      "Dùng \"by\" + phương tiện (by bus, by car); riêng đi bộ nói \"on foot\"."
    ],
    "examples": [
      {
        "text": "How do you go to school?",
        "ipa": "/haʊ duː juː ɡəʊ tə skuːl/",
        "meaning": "Bạn đi học bằng gì?"
      },
      {
        "text": "I go by bike.",
        "ipa": "/aɪ ɡəʊ baɪ baɪk/",
        "meaning": "Mình đi bằng xe đạp."
      },
      {
        "text": "She goes to school on foot.",
        "ipa": "/ʃiː ɡəʊz tə skuːl ɒn fʊt/",
        "meaning": "Bạn ấy đi bộ đến trường."
      }
    ]
  },
  {
    "id": "en-5-grammar-20",
    "grade": 5,
    "category": "grammar",
    "no": 20,
    "title": "Which place would you like to visit?",
    "shortTitle": "Which place would you like to visit?",
    "titleVi": "Nơi bạn muốn đến",
    "titleIpa": "/ˈɡræmə(r)/",
    "rules": [
      "Hỏi: Which place would you like to visit?",
      "Trả lời: I'd like to visit + địa điểm."
    ],
    "concept": [
      "Dùng \"I'd like to visit ...\" để nói nơi mình mong muốn được đến thăm."
    ],
    "examples": [
      {
        "text": "Which place would you like to visit?",
        "ipa": "/wɪtʃ pleɪs wʊd juː laɪk tə ˈvɪzɪt/",
        "meaning": "Bạn muốn đến thăm nơi nào?"
      },
      {
        "text": "I'd like to visit Hoi An.",
        "ipa": "/aɪd laɪk tə ˈvɪzɪt hɔɪ æn/",
        "meaning": "Mình muốn đến thăm Hội An."
      },
      {
        "text": "What do you think of it?",
        "ipa": "/wɒt duː juː θɪŋk əv ɪt/",
        "meaning": "Bạn nghĩ gì về nơi đó?"
      },
      {
        "text": "It's more beautiful than I thought.",
        "ipa": "/ɪts mɔː ˈbjuːtɪfl ðən aɪ θɔːt/",
        "meaning": "Nó đẹp hơn mình nghĩ."
      }
    ]
  }
];

/**
 * Formats an EnglishLesson into editable multi-line worksheet text.
 * Format per line:
 *  - "#Heading | /ipa/ | meaning"  -> Solid section title + optional trace lines if enabled, or section banner
 *  - ">Note text"                  -> Solid rule / concept note line (no tracing lines below)
 *  - "Sample | /ipa/ | meaning"    -> Solid sample with IPA & meaning + tracing lines below
 *  - Blank line                    -> Blank grid spacing
 */
export function buildEnglishLessonText(lesson: EnglishLesson, includeUnitHeader = true): string {
  const lines: string[] = [];
  if (lesson.category === 'unit') {
    if (includeUnitHeader) {
      lines.push(`${lesson.title} | ${lesson.titleIpa} | ${lesson.titleVi}`);
      lines.push('');
    }
    if (lesson.words && lesson.words.length > 0) {
      lines.push(`Vocabulary | /vəˈkæbjələri/ | Từ vựng`);
      lesson.words.forEach((w, idx) => {
        lines.push(`${idx + 1}. ${w.text} | ${w.ipa} | ${w.meaning}`);
      });
    }
    if (lesson.sentences && lesson.sentences.length > 0) {
      lines.push('');
      lines.push(`Sentences | /ˈsentənsɪz/ | Mẫu câu`);
      lesson.sentences.forEach((s) => {
        lines.push(`${s.text} | ${s.ipa} | ${s.meaning}`);
      });
    }
  } else {
    if (includeUnitHeader) {
      lines.push(`Grammar ${lesson.no}: ${lesson.title} |  | Ngữ pháp – ${lesson.titleVi}`);
      lines.push('');
    }
    if (lesson.rules && lesson.rules.length > 0) {
      lines.push(`>Rules — Quy tắc:`);
      lesson.rules.forEach((r) => lines.push(`>- ${r}`));
    }
    if (lesson.concept && lesson.concept.length > 0) {
      lines.push(`>Concept — Khái niệm:`);
      lesson.concept.forEach((c) => lines.push(`>${c}`));
    }
    if (lesson.examples && lesson.examples.length > 0) {
      lines.push('');
      lines.push(`Examples | /ɪɡˈzɑːmplz/ | Ví dụ`);
      lesson.examples.forEach((ex) => {
        lines.push(`${ex.text} | ${ex.ipa} | ${ex.meaning}`);
      });
    }
  }
  return lines.join('\n');
}
