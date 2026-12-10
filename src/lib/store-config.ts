import type { DeliveryZone, OrderStatus } from "./types";

/**
 * Configurable WAXKISS official business & delivery settings.
 * Verified from https://waxkiss.mn/ (Shop ID 19395).
 * Do NOT overwrite with unconfirmed third-party directory entries
 * (e.g. Tara Center 2F B-214) without business owner confirmation.
 */
export const STORE_CONFIG = {
  brandName: "WAXKISS",
  taglineEn: "SWEET BEAUTY, MADE FOR YOU.",
  taglineMn: "Өдөр бүрийн гоо сайхны жижигхэн баяр баясгалан.",
  officialStore: {
    name: "WAXKISS — Peace Mall салбар",
    address: "PEACE MALL shopping center 1 давхарт 101 тоот.",
    phone: "77006620",
    email: "Royalcosmeticsmn@gmail.com",
    sourceNote: "Албан ёсны waxkiss.mn вэбсайтаас баталгаажсан мэдээлэл",
  },
  social: {
    facebook: "https://www.facebook.com/waxkissmongolia",
    instagram: "https://www.instagram.com/wax_center_mongolia/",
    facebookHandle: "@waxkissmongolia",
    instagramHandle: "@wax_center_mongolia",
  },
  deliveryTimeframe: "Захиалга баталгаажсанаас хойш 24–72 цагийн дотор хүргэнэ.",
  paymentRule:
    "Бараа бүтээгдэхүүний үнийн дүн дээр бүсчлэлээр заасан хүргэлтийн төлбөрийг хамтад нь шилжүүлснээр захиалга баталгаажна. Хэрэв захиалга хүлээгдэж байна төлөвт байвал хүргэлтийн төлбөр дутуу байгаа эсэхийг шалгана уу.",
  deliveryZones: [
    {
      id: "zone-abc",
      title: "А, В, С бүсчлэл доторх хүргэлт",
      description: "Офицеруудын ордон, Таван шар, Зайсан, Хүннү молл, 7 буудал хүртэл",
      fee: 10000,
      freeThreshold: 250000,
      isCountryside: false,
      eta: "24–72 цаг",
    },
    {
      id: "zone-outer",
      title: "С бүсээс гадагш хүргэлт",
      description:
        "Чулуун овоо, Ботаникийн эцэс, Бэлх, Сэлх, Яармаг, Нисэхийн тойрог, Буянт-Ухаа 1, 2, Салхит, Содон хороолол, СХД",
      fee: 18000,
      freeThreshold: 250000,
      isCountryside: false,
      eta: "24–72 цаг",
    },
    {
      id: "zone-countryside",
      title: "Хөдөө орон нутаг (С бүс доторх унаанд хүргэх)",
      description: "Орон нутгийн унаа, шуудангийн цэгт хүргэж хүлээлгэн өгнө",
      fee: 15000,
      freeThreshold: null,
      isCountryside: true,
      eta: "24–72 цаг",
    },
    {
      id: "pickup-peace-mall",
      title: "Дэлгүүрээс өөрөө очиж авах",
      description: "PEACE MALL shopping center 1 давхарт 101 тоот",
      fee: 0,
      freeThreshold: 0,
      isCountryside: false,
      isPickup: true,
      eta: "Захиалга бэлэн болмогц",
    },
  ] satisfies DeliveryZone[],
  orderStatuses: {
    pending_payment: {
      label: "Төлбөр хүлээгдэж байна",
      description: "Захиалга бүртгэгдсэн. QPay / дансны төлбөр баталгаажихыг хүлээж байна.",
    },
    payment_confirmed: {
      label: "Төлбөр баталгаажсан",
      description: "Бараа болон хүргэлтийн төлбөр бүрэн баталгаажлаа.",
    },
    preparing: {
      label: "Бэлтгэж байна",
      description: "Таны гоо сайхны захиалгыг нямбай савлаж бэлтгэж байна.",
    },
    out_for_delivery: {
      label: "Хүргэлтэнд гарсан",
      description: "Хүргэлтийн ажилтан таны хаяг руу гарсан байна.",
    },
    delivered: {
      label: "Хүргэгдсэн",
      description: "Захиалга амжилттай хүлээлгэн өгөгдлөө.",
    },
    cancelled: {
      label: "Цуцлагдсан",
      description: "Захиалга цуцлагдсан байна.",
    },
  } satisfies Record<OrderStatus, { label: string; description: string }>,
} as const;

export function calculateZoneDeliveryFee(zone: DeliveryZone, subtotal: number): number {
  if (zone.isPickup || zone.fee === 0) return 0;
  if (zone.freeThreshold !== null && subtotal >= zone.freeThreshold) return 0;
  return zone.fee;
}
