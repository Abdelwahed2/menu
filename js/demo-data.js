/* نسخة احتياطية تظهر لو ملف data/products.json مش متاح */
window.MENU_DEMO = {
  "version": 2,
  "updatedAt": "2026-12-01T08:00:00.000Z",
  "store": {
    "name": "مطعم الأصيل",
    "kicker": "منيو إلكتروني · QR",
    "tagline": "أكل بيتي طازة، من إيدينا لإيديك. اختار طلبك وابعته على واتساب في ثواني.",
    "logo": "assets/logo.svg",
    "cover": "assets/cover.svg",
    "whatsapp": "201275678311",
    "phone": "+20 127 567 8311",
    "address": "شارع الجمهورية، فاقوس، الشرقية",
    "hours": "يومياً من ١٠ ص لـ ١٢ بالليل",
    "mapUrl": "",
    "instagram": "",
    "facebook": "",
    "deliveryFee": 15,
    "minOrder": 50,
    "notice": ""
  },
  "categories": [
    {
      "id": "c_hot",
      "name": "قهوة ومشروبات ساخنة"
    },
    {
      "id": "c_cold",
      "name": "مشروبات باردة"
    },
    {
      "id": "c_sand",
      "name": "سندوتشات"
    },
    {
      "id": "c_main",
      "name": "أطباق رئيسية"
    },
    {
      "id": "c_sweet",
      "name": "حلويات"
    }
  ],
  "products": [
    {
      "id": "p_1",
      "name": "قهوة تركي",
      "desc": "بن محوج على الطريقة التركي، على الرملة",
      "price": 30,
      "categoryId": "c_hot",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(24%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(24%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(24%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(24%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209h12v6a5%205%200%200%201-5%205h-2a5%205%200%200%201-5-5V9Z%22%2F%3E%3Cpath%20d%3D%22M18%2010.5h1.4a2.4%202.4%200%200%201%200%204.8H18%22%2F%3E%3Cpath%20d%3D%22M8.5%203v3M12%202v4M15.5%203v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": true,
      "options": [
        {
          "id": "o_sugar",
          "name": "مستوى السكر",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_none",
              "name": "سادة",
              "price": 0
            },
            {
              "id": "ch_low",
              "name": "سكر خفيف",
              "price": 0
            },
            {
              "id": "ch_mid",
              "name": "سكر وسط",
              "price": 0
            },
            {
              "id": "ch_high",
              "name": "سكر زيادة",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_2",
      "name": "قهوة فرنساوي",
      "desc": "بالحليب ورغوة خفيفة على الوش",
      "price": 38,
      "categoryId": "c_hot",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(30%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(30%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(30%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(30%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209h12v6a5%205%200%200%201-5%205h-2a5%205%200%200%201-5-5V9Z%22%2F%3E%3Cpath%20d%3D%22M18%2010.5h1.4a2.4%202.4%200%200%201%200%204.8H18%22%2F%3E%3Cpath%20d%3D%22M8.5%203v3M12%202v4M15.5%203v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_sugar",
          "name": "مستوى السكر",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_none",
              "name": "سادة",
              "price": 0
            },
            {
              "id": "ch_low",
              "name": "سكر خفيف",
              "price": 0
            },
            {
              "id": "ch_mid",
              "name": "سكر وسط",
              "price": 0
            },
            {
              "id": "ch_high",
              "name": "سكر زيادة",
              "price": 0
            }
          ]
        },
        {
          "id": "o_milk",
          "name": "الحليب",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_m1",
              "name": "حليب",
              "price": 0
            },
            {
              "id": "ch_m2",
              "name": "حليب زيادة",
              "price": 5
            },
            {
              "id": "ch_m3",
              "name": "بدون حليب",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_3",
      "name": "شاي كشري",
      "desc": "شاي ثقيل بالنعناع الطازج",
      "price": 15,
      "categoryId": "c_hot",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(95%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(95%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(95%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(95%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209h12v6a5%205%200%200%201-5%205h-2a5%205%200%200%201-5-5V9Z%22%2F%3E%3Cpath%20d%3D%22M18%2010.5h1.4a2.4%202.4%200%200%201%200%204.8H18%22%2F%3E%3Cpath%20d%3D%22M8.5%203v3M12%202v4M15.5%203v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_sugar",
          "name": "مستوى السكر",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_none",
              "name": "سادة",
              "price": 0
            },
            {
              "id": "ch_low",
              "name": "سكر خفيف",
              "price": 0
            },
            {
              "id": "ch_mid",
              "name": "سكر وسط",
              "price": 0
            },
            {
              "id": "ch_high",
              "name": "سكر زيادة",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_4",
      "name": "نسكافيه باللبن",
      "desc": "نسكافيه كريمي بالحليب الساقع",
      "price": 35,
      "categoryId": "c_hot",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(20%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(20%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(20%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(20%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209h12v6a5%205%200%200%201-5%205h-2a5%205%200%200%201-5-5V9Z%22%2F%3E%3Cpath%20d%3D%22M18%2010.5h1.4a2.4%202.4%200%200%201%200%204.8H18%22%2F%3E%3Cpath%20d%3D%22M8.5%203v3M12%202v4M15.5%203v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_sugar",
          "name": "مستوى السكر",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_none",
              "name": "سادة",
              "price": 0
            },
            {
              "id": "ch_low",
              "name": "سكر خفيف",
              "price": 0
            },
            {
              "id": "ch_mid",
              "name": "سكر وسط",
              "price": 0
            },
            {
              "id": "ch_high",
              "name": "سكر زيادة",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_5",
      "name": "عصير برتقال",
      "desc": "معصور طازة في المحل، بدون سكر مضاف",
      "price": 40,
      "categoryId": "c_cold",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(32%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(32%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(32%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(32%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7%204h10l-1.2%2012.4a3%203%200%200%201-3%202.7h-1.6a3%203%200%200%201-3-2.7L7%204Z%22%2F%3E%3Cpath%20d%3D%22M7.7%209.5h8.6%22%2F%3E%3Cpath%20d%3D%22M12.5%204%209.5%2020%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": true,
      "options": [
        {
          "id": "o_size",
          "name": "الحجم",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_s",
              "name": "وسط",
              "price": 0
            },
            {
              "id": "ch_m",
              "name": "وسط كبير",
              "price": 10
            },
            {
              "id": "ch_l",
              "name": "كبير",
              "price": 18
            }
          ]
        }
      ]
    },
    {
      "id": "p_6",
      "name": "ليمون بالنعناع",
      "desc": "ليمون بلدي ونعناع، تلج مجروش",
      "price": 35,
      "categoryId": "c_cold",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(80%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(80%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(80%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(80%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7%204h10l-1.2%2012.4a3%203%200%200%201-3%202.7h-1.6a3%203%200%200%201-3-2.7L7%204Z%22%2F%3E%3Cpath%20d%3D%22M7.7%209.5h8.6%22%2F%3E%3Cpath%20d%3D%22M12.5%204%209.5%2020%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_sugar",
          "name": "مستوى السكر",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_none",
              "name": "سادة",
              "price": 0
            },
            {
              "id": "ch_low",
              "name": "سكر خفيف",
              "price": 0
            },
            {
              "id": "ch_mid",
              "name": "سكر وسط",
              "price": 0
            },
            {
              "id": "ch_high",
              "name": "سكر زيادة",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_7",
      "name": "مياه معدنية",
      "desc": "زجاجة ٦٠٠ مل",
      "price": 10,
      "categoryId": "c_cold",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(200%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(200%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(200%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(200%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M10%202.5h4v3.2l1.8%202.8V20a1.8%201.8%200%200%201-1.8%201.8h-4A1.8%201.8%200%200%201%208.2%2020V8.5L10%205.7V2.5Z%22%2F%3E%3Cpath%20d%3D%22M8.2%2013.5h7.6%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": []
    },
    {
      "id": "p_8",
      "name": "سندوتش شاورما فراخ",
      "desc": "شاورما على الفحم، صوص ثومية، مخلل",
      "price": 80,
      "categoryId": "c_sand",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(40%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(40%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(40%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(40%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%209.2A8.5%208.5%200%200%201%2020.5%209.2v.8H3.5v-.8Z%22%2F%3E%3Cpath%20d%3D%22M3.5%2013.5h17V15a4.5%204.5%200%200%201-4.5%204.5H8A4.5%204.5%200%200%201%203.5%2015v-1.5Z%22%2F%3E%3Cpath%20d%3D%22M7%2013.5v2M12%2013.5v2M17%2013.5v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": true,
      "options": [
        {
          "id": "o_size",
          "name": "الحجم",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_s",
              "name": "وسط",
              "price": 0
            },
            {
              "id": "ch_m",
              "name": "دوبل",
              "price": 35
            },
            {
              "id": "ch_l",
              "name": "كبير",
              "price": 55
            }
          ]
        },
        {
          "id": "o_add",
          "name": "إضافات",
          "required": false,
          "multi": true,
          "choices": [
            {
              "id": "ch_c1",
              "name": "جبنة شيدر",
              "price": 10
            },
            {
              "id": "ch_c2",
              "name": "بطاطس",
              "price": 10
            },
            {
              "id": "ch_c3",
              "name": "مخلل زيادة",
              "price": 0
            },
            {
              "id": "ch_c4",
              "name": "شطة",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_9",
      "name": "سندوتش فاهيتا",
      "desc": "فراخ مشوية مع فلفل ألوان وصوص",
      "price": 75,
      "categoryId": "c_sand",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(15%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(15%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(15%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(15%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%209.2A8.5%208.5%200%200%201%2020.5%209.2v.8H3.5v-.8Z%22%2F%3E%3Cpath%20d%3D%22M3.5%2013.5h17V15a4.5%204.5%200%200%201-4.5%204.5H8A4.5%204.5%200%200%201%203.5%2015v-1.5Z%22%2F%3E%3Cpath%20d%3D%22M7%2013.5v2M12%2013.5v2M17%2013.5v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_spicy",
          "name": "الحرارة",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_sp1",
              "name": "عادي",
              "price": 0
            },
            {
              "id": "ch_sp2",
              "name": "حار",
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "p_10",
      "name": "برجر لحم",
      "desc": "قطعة لحم ١٥٠ جم، خس وطماطم وصوص خاص",
      "price": 95,
      "categoryId": "c_sand",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(8%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(8%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(8%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(8%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%209.2A8.5%208.5%200%200%201%2020.5%209.2v.8H3.5v-.8Z%22%2F%3E%3Cpath%20d%3D%22M3.5%2013.5h17V15a4.5%204.5%200%200%201-4.5%204.5H8A4.5%204.5%200%200%201%203.5%2015v-1.5Z%22%2F%3E%3Cpath%20d%3D%22M7%2013.5v2M12%2013.5v2M17%2013.5v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_badd",
          "name": "إضافات",
          "required": false,
          "multi": true,
          "choices": [
            {
              "id": "ch_b1",
              "name": "جبنة شيدر",
              "price": 10
            },
            {
              "id": "ch_b2",
              "name": "بيضة",
              "price": 10
            },
            {
              "id": "ch_b3",
              "name": "بيكون",
              "price": 20
            }
          ]
        }
      ]
    },
    {
      "id": "p_11",
      "name": "كشري",
      "desc": "أرز ومكرونة وعدس، صلصة ودقة",
      "price": 60,
      "categoryId": "c_main",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(45%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(45%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(45%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(45%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%2011.5h17a8.5%208.5%200%200%201-17%200Z%22%2F%3E%3Cpath%20d%3D%22M8.5%208.2c0-2%201.6-2%201.6-4M13.9%208.2c0-2%201.6-2%201.6-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": true,
      "options": [
        {
          "id": "o_size",
          "name": "الحجم",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_s",
              "name": "وسط",
              "price": 0
            },
            {
              "id": "ch_m",
              "name": "كبير",
              "price": 15
            },
            {
              "id": "ch_l",
              "name": "كبير",
              "price": 25
            }
          ]
        },
        {
          "id": "o_kadd",
          "name": "إضافات",
          "required": false,
          "multi": true,
          "choices": [
            {
              "id": "ch_k1",
              "name": "دقة زيادة",
              "price": 5
            },
            {
              "id": "ch_k2",
              "name": "شطة",
              "price": 0
            },
            {
              "id": "ch_k3",
              "name": "حمص",
              "price": 10
            }
          ]
        }
      ]
    },
    {
      "id": "p_12",
      "name": "رز معمر",
      "desc": "رز باللبن واللحمة في الفرن",
      "price": 85,
      "categoryId": "c_main",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(38%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(38%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(38%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(38%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%2011.5h17a8.5%208.5%200%200%201-17%200Z%22%2F%3E%3Cpath%20d%3D%22M8.5%208.2c0-2%201.6-2%201.6-4M13.9%208.2c0-2%201.6-2%201.6-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": [
        {
          "id": "o_size",
          "name": "الحجم",
          "required": true,
          "multi": false,
          "choices": [
            {
              "id": "ch_s",
              "name": "وسط",
              "price": 0
            },
            {
              "id": "ch_m",
              "name": "وسط كبير",
              "price": 20
            },
            {
              "id": "ch_l",
              "name": "كبير",
              "price": 35
            }
          ]
        }
      ]
    },
    {
      "id": "p_13",
      "name": "فراخ مشوية",
      "desc": "ربع فرخة مشوية مع أرز وسلطة",
      "price": 120,
      "categoryId": "c_main",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(28%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(28%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(28%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(28%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%2011.5h17a8.5%208.5%200%200%201-17%200Z%22%2F%3E%3Cpath%20d%3D%22M8.5%208.2c0-2%201.6-2%201.6-4M13.9%208.2c0-2%201.6-2%201.6-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": []
    },
    {
      "id": "p_14",
      "name": "أم علي",
      "desc": "باللبن والمكسرات، سخنة من الفرن",
      "price": 45,
      "categoryId": "c_sweet",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(25%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(25%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(25%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(25%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4.5%2020.5h15v-6.2a3.2%203.2%200%200%200-3.2-3.2H7.7a3.2%203.2%200%200%200-3.2%203.2v6.2Z%22%2F%3E%3Cpath%20d%3D%22M4.5%2016.2c1.6%201.6%203.2%201.6%204.8%200s3.2-1.6%204.8%200%203.2%201.6%204.9%200%22%2F%3E%3Cpath%20d%3D%22M12%2011.1V8%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%226%22%20r%3D%221.3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": []
    },
    {
      "id": "p_15",
      "name": "تشيز كيك",
      "desc": "قطعة تشيز كيك بصوص الفراولة",
      "price": 55,
      "categoryId": "c_sweet",
      "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20480%20360%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22hsl(340%2C64%25%2C96%25)%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22hsl(340%2C46%25%2C85%25)%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22480%22%20height%3D%22360%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22180%22%20r%3D%2292%22%20fill%3D%22hsl(340%2C72%25%2C99%25)%22%20opacity%3D%22.9%22%2F%3E%3Cg%20transform%3D%22translate(240%2C180)%20scale(4.6)%20translate(-12%2C-12)%22%20fill%3D%22none%22%20stroke%3D%22hsl(340%2C42%25%2C36%25)%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4.5%2020.5h15v-6.2a3.2%203.2%200%200%200-3.2-3.2H7.7a3.2%203.2%200%200%200-3.2%203.2v6.2Z%22%2F%3E%3Cpath%20d%3D%22M4.5%2016.2c1.6%201.6%203.2%201.6%204.8%200s3.2-1.6%204.8%200%203.2%201.6%204.9%200%22%2F%3E%3Cpath%20d%3D%22M12%2011.1V8%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%226%22%20r%3D%221.3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
      "available": true,
      "featured": false,
      "options": []
    }
  ]
};
