
const phoneImages = {
  iphone16: "https://www.apple.com/newsroom/images/2024/09/apple-introduces-iphone-16-and-iphone-16-plus/article/geo/Apple-iPhone-16-hero-geo-240909_inline.jpg.large.jpg",

  galaxyS25: "https://images.samsung.com/is/image/samsung/p6pim/th/2501/gallery/th-galaxy-s25-s931-534321-sm-s931blgcthl-544696921?$720_576_JPG$",

  xiaomi15: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBsFy6d9teZVpo49bfg-xjGxTyLIA0VSQkofQ0PuFj3w&s=10",

  reno13: "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-5g/white-blue.png",

  vivoV50: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5X06AGZ9_54c8kddYmCP-2-okCh7yheRGRh_s0eQ5Rw&s=10",

  galaxyA56: "https://api.samsungmobilepress.com/api/v1/file/40C8A8320E66A4CAC1D4C645A46F70A08A6D3C1507FC8C4E8B5824624F49D488520B61EDFFEB06BFCA15F1EBBCAE7E12A54C4F5DEA14FB8E988573124D9F9D5CE6FEA7132429C5C5BA97F28D0AD1D02ACF46167294946C7BFF3383555E03789FB445E76A0C97032FAB04199698385B4326A14D6D82F1172D6DE91F72028D4AFC6022AF43EBD8CBAC88561FE5A8DEC663",

  iphone16ProMax: "https://marketplace-backend-docs.compasia.co.th/iPhone_16_Pro_Max_Natural_Titanium_1-square_medium_f80b1d41-d03e-421e-8a15-d24ad7500081_800x800-01M0J11A6GCVA9Y3X9XR0KTGJX.jpg",

  iphone16e: "https://cdn.kalvo.com/uploads/img/gallery/68849-apple-iphone-16e-1.jpg",

  galaxyS25Ultra: "https://www.iphone-droid.net/spec/wp-content/uploads/2025/01/Samsung-Galaxy-S25-Ultra-Titanium-Gray.jpg",

  iphone17Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoHKp7N5xFXsErpEQUfiYXw_JgwjK7pCAt-vQIvvRg6A&s=10",

  iphone17: "https://media.studio7thailand.com/201841/iPhone_17_Lavender_PDP_Image_Position_1_Lavender_Color__TH-TH.jpg",

  galaxyZFold7: "https://static-jaymart.com/ecom/public/2zJHCbnvktbolpC5izidgQon2UK.jpg",

  galaxyZFlip7: "https://static-jaymart.com/ecom/public/2zIqfAY21kPcrSt4aWUzERqpKmh.jpg",

  galaxyS25FE: "https://houkandbank.com/cdn/shop/files/messageImage_1785125711934_0.jpg?v=1785126179&width=1946",

  galaxyA36: "https://images.samsung.com/is/image/samsung/assets/us/smartphones/galaxy-a36-5g/03172025/Galaxy_A36-highlights-CO15-tab-1-design-mo.jpg?$624_624_JPG$",

  galaxyA26: "https://images.samsung.com/is/image/samsung/p6pim/th/sm-a266bzkhthl/gallery/th-galaxy-a26-5g-sm-a266-sm-a266bzkhthl-545367932?$1164_776_PNG$",

  xiaomi15Ultra: "https://down-th.img.susercontent.com/file/th-11134207-7rasd-m8n19yv5ymw00c",

  POCOX7Pro: "https://myworldphone.com/cdn/shop/files/7e3bff41-e598-42d9-9234-88c89a33039c.png?v=1779556589&width=1445",

  POCOF7Ultra: "https://i02.appmifile.com/465_operator_sg/12/03/2025/31acf858b93dd16ef13a9cc878d926c0.png",

  POCOM7Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlDcJ-VG5oqIgvsy-37DhMSrN939SNClDKYAhdzSRp8w&s=10",

  RedmiNote14Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhTmAEVWWa_8v_oYdpOCCSBXvQTXHxQ5VxS5qamV41eg&s=10",

  RedmiNote14: "https://static-jaymart.com/ecom/public/2rNckosaCA498NwiEBMCt3UjquI.jpg",

  Redmi14C: "https://www.iphone-droid.net/spec/wp-content/uploads/2024/08/Redmi-14C-Sage-Green.jpg",

  OPPOFindX8Pro: "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x8-series-en/find-x8-pro/products/932-720.png",

  OPPOReno14: "https://static-jaymart.com/ecom/public/2ywXQ0DBAf0PKqltdXHWWgk31Lc.jpg",

  OPPOA5Pro: "https://www.alottechs.com/wp-content/uploads/2025/11/OPPO-A5-Pro-5G-Bloom-Pink.jpg",

  OPPOA5: "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/a5-series-en/v2/specs/white-green.png",

  VivoX200Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR37vPoqutSJkLc-1eZ012jTVH4Ao32sRx4PxtFuNiIbA&s=10",

  VivoV60: "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1756217984956/372d5eab9f19eee073ed336ab5ce6a4b.png",

  VivoY39: "https://www.suksapanpanit.com/assets/uploads/media-uploader/vivo-y39-purple1758096152.jpg",

  VivoY29: "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1747282584739/c4216d1f4627453893db53e721acad62.png",

  RealmeGT7Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh-WI1ae7yJyYlhAuCS3RBnfTrMSxnU8qkQKd2OHljigrcCY9NoAxwvvY&s=10",

  RealmeGT7: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh-WI1ae7yJyYlhAuCS3RBnfTrMSxnU8qkQKd2OHljigrcCY9NoAxwvvY&s=10",

  Realme14Proplus: "https://fdn2.gsmarena.com/vv/bigpic/realme-14pro-plus.jpg",

  Realme14: "https://static-jaymart.com/ecom/public/2unjgG81HmsVw743Rd7vpLjUfAs.jpg",

  iQOO13: "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1733208370211/80fb443e50a398c4e92d1e9f2da32b45.png",

  OnePlus13: "https://www.flashfly.net/wp/wp-content/uploads/2024/11/white-1101.png",

  HONORMagic7Pro: "https://www-file.honor.com/content/dam/honor/th/products/smartphone/honor-magic7-pro/share.png",

  HONOR400: "https://static-jaymart.com/ecom/public/2ytPivlFrZR3iYntFTMHv5AaLs4.jpg",

  HONORX9c: "https://www.alottechs.com/wp-content/uploads/2025/08/Honor-X9C-Black.jpg",

  HUAWEIPura70Ultra: "https://img01.huaweifile.com/sg/ms/th/pms/uomcdn/TH_HW_B2C/pms/202405/gbom/6942103124471/800_800_58C637193F4454B73C12B345499752B0mp.png",

  HUAWEINova13Pro: "https://static-jaymart.com/ecom/public/2rsjD9aA0CYgYAel3a5mvdsHPsH.jpg",

  InfinixGT30Pro: "https://static-jaymart.com/ecom/public/38KfZVFQrQDPvxwxNm4r43CJGpZ.jpg",

  InfinixNote50Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBbUgfBaPEV_Bo3zdLU7qk_ITbsyzFDo4sBkoNyyxFFwfnjNyuqL3BEdw2&s=10",

  MotorolaMotoG86: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfrMqtjKs8G__8ALRk7xUuT-H2C_ZoQV7PFWEFSnjtOw&s=10",

  MotorolaEdge60Pro: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM32AyqlBGu2IladYS1twWR9bG8yhEJt2OZ0B05CeUfA&s=10",
  
};
const phones = [
{
 id:1, brand:"Apple", name:"iPhone 16",
   image:phoneImages.iphone16,
 price:26900, cpu:"A18", ram:"8 GB", storage:"128 GB",
 screen:"6.1 นิ้ว OLED", camera:"48 + 12 MP",
 battery:"ประมาณ 3,561 mAh", os:"iOS",
 network:"5G", rating:"9.2/10",
 description:"สมาร์ตโฟนสำหรับผู้ที่ต้องการประสิทธิภาพสูง กล้องคุณภาพดี และระบบ iOS"
},
{
 id:2, brand:"Samsung", name:"Galaxy S25",
  image:phoneImages.galaxyS25,
 price:29900, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"6.2 นิ้ว AMOLED", camera:"50 + 10 + 12 MP",
 battery:"4,000 mAh", os:"Android",
 network:"5G", rating:"9.4/10",
 description:"มือถือเรือธงที่โดดเด่นด้านหน้าจอ ประสิทธิภาพ และฟีเจอร์ AI"
},
{
 id:3, brand:"Xiaomi", name:"Xiaomi 15",
  image:phoneImages.xiaomi15,
 price:26990, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"6.36 นิ้ว AMOLED", camera:"50 + 50 + 50 MP",
 battery:"5,240 mAh", os:"Android",
 network:"5G", rating:"9.3/10",
 description:"มือถือประสิทธิภาพสูง เหมาะกับการเล่นเกมและถ่ายภาพ"
},
{
 id:4, brand:"OPPO", name:"Reno13 5G",
  image:phoneImages.reno13,
 price:17999, cpu:"Dimensity 8350", ram:"12 GB", storage:"256 GB",
 screen:"6.59 นิ้ว AMOLED", camera:"50 + 8 + 2 MP",
 battery:"5,600 mAh", os:"Android",
 network:"5G", rating:"8.8/10",
 description:"เน้นการถ่ายภาพ ดีไซน์สวย และแบตเตอรี่ความจุสูง"
},
{
 id:5, brand:"vivo", name:"V50",
  image:phoneImages.vivoV50,
 price:15999, cpu:"Snapdragon 7 Gen 3", ram:"12 GB", storage:"256 GB",
 screen:"6.77 นิ้ว AMOLED", camera:"50 + 50 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"8.9/10",
 description:"เหมาะสำหรับผู้ที่ชื่นชอบการถ่ายภาพบุคคลและใช้งานตลอดวัน"
},
{
 id:6, brand:"Samsung", name:"Galaxy A56 5G",
  image:phoneImages.galaxyA56,
 price:13999, cpu:"Exynos 1580", ram:"8 GB", storage:"128 GB",
 screen:"6.7 นิ้ว AMOLED", camera:"50 + 12 + 5 MP",
 battery:"5,000 mAh", os:"Android",
 network:"5G", rating:"8.7/10",
 description:"สมาร์ตโฟนระดับกลางสำหรับการใช้งานทั่วไปและความบันเทิง"
},
{
 id:7, brand:"Apple", name:"iPhone 16 Pro Max",
  image:phoneImages.iphone16ProMax,
 price:48900, cpu:"A18 Pro", ram:"8 GB", storage:"256 GB",
 screen:"6.9 นิ้ว OLED", camera:"48 + 48 + 12 MP",
 battery:"ประมาณ 4,685 mAh", os:"iOS",
 network:"5G", rating:"9.8/10",
 description:"มือถือเรือธงของ Apple เน้นกล้อง ประสิทธิภาพ และหน้าจอขนาดใหญ่"
},
{
 id:8, brand:"Apple", name:"iPhone 16e",
 image:phoneImages.iphone16e,
 price:22900, cpu:"A18", ram:"8 GB", storage:"128 GB",
 screen:"6.1 นิ้ว OLED", camera:"48 MP",
 battery:"ประมาณ 4,005 mAh", os:"iOS",
 network:"5G", rating:"8.9/10",
 description:"iPhone สำหรับการใช้งานทั่วไปที่ต้องการประสิทธิภาพของชิป A18"
},
{
 id:9, brand:"Samsung", name:"Galaxy S25 Ultra",
 image:phoneImages.galaxyS25Ultra,
 price:46900, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"6.9 นิ้ว AMOLED", camera:"200 + 50 + 50 + 10 MP",
 battery:"5,000 mAh", os:"Android",
 network:"5G", rating:"9.9/10",
 description:"มือถือเรือธงพร้อม S Pen กล้องความละเอียดสูง และฟีเจอร์ AI"
},
{
 id:10, brand:"Samsung", name:"Galaxy Z Flip7",
 image:phoneImages.galaxyZFlip7,
 price:40900, cpu:"Exynos 2500", ram:"12 GB", storage:"256 GB",
 screen:"6.9 นิ้ว AMOLED", camera:"50 + 12 MP",
 battery:"4,300 mAh", os:"Android",
 network:"5G", rating:"9.2/10",
 description:"สมาร์ตโฟนจอพับขนาดกะทัดรัด ดีไซน์ทันสมัย"
},
{
 id:11, brand:"Samsung", name:"Galaxy Z Fold7",
 image:phoneImages.galaxyZFold7,
 price:67900, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"8.0 นิ้ว AMOLED", camera:"200 + 12 + 10 MP",
 battery:"4,400 mAh", os:"Android",
 network:"5G", rating:"9.7/10",
 description:"มือถือจอพับขนาดใหญ่ เหมาะกับการทำงานและความบันเทิง"
},
{
 id:12, brand:"Xiaomi", name:"Xiaomi 15 Ultra",
 image:phoneImages.xiaomi15Ultra,
 price:42990, cpu:"Snapdragon 8 Elite", ram:"16 GB", storage:"512 GB",
 screen:"6.73 นิ้ว AMOLED", camera:"50 + 50 + 50 + 200 MP",
 battery:"5,410 mAh", os:"Android",
 network:"5G", rating:"9.8/10",
 description:"สมาร์ตโฟนเรือธงที่โดดเด่นด้านการถ่ายภาพและเลนส์ Leica"
},
{
 id:13, brand:"Xiaomi", name:"Redmi Note 14 Pro 5G",
 image:phoneImages.RedmiNote14Pro,
 price:12990, cpu:"Dimensity 7300 Ultra", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"200 + 8 + 2 MP",
 battery:"5,110 mAh", os:"Android",
 network:"5G", rating:"8.8/10",
 description:"มือถือระดับกลางที่เน้นกล้องความละเอียดสูงและหน้าจอคุณภาพดี"
},
{
 id:14, brand:"Xiaomi", name:"POCO F7 Ultra",
 image:phoneImages.POCOF7Ultra,
 price:23990, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"50 + 50 + 32 MP",
 battery:"5,300 mAh", os:"Android",
 network:"5G", rating:"9.5/10",
 description:"สมาร์ตโฟนประสิทธิภาพสูง เหมาะกับการเล่นเกมและใช้งานหนัก"
},
{
 id:15, brand:"Xiaomi", name:"POCO X7 Pro",
 image:phoneImages.POCOX7Pro,
 price:11990, cpu:"Dimensity 8400 Ultra", ram:"12 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"50 + 8 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.1/10",
 description:"มือถือที่เน้นความคุ้มค่าและประสิทธิภาพสำหรับการเล่นเกม"
},
{
 id:16, brand:"realme", name:"realme GT 7 Pro",
 image:phoneImages.RealmeGT7Pro,
 price:29999, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"512 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"50 + 50 + 8 MP",
 battery:"6,500 mAh", os:"Android",
 network:"5G", rating:"9.5/10",
 description:"มือถือเรือธงที่โดดเด่นด้านความเร็ว แบตเตอรี่ และหน้าจอ"
},
{
 id:17, brand:"realme", name:"realme 14 Pro+ 5G",
 image:phoneImages.Realme14Proplus,
 price:16999, cpu:"Snapdragon 7s Gen 3", ram:"12 GB", storage:"256 GB",
 screen:"6.83 นิ้ว OLED", camera:"50 + 50 + 8 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"8.9/10",
 description:"มือถือที่เน้นการถ่ายภาพบุคคลและดีไซน์สวยงาม"
},
{
 id:18, brand:"OPPO", name:"Find X8 Pro",
 image:phoneImages.OPPOFindX8Pro,
 price:39999, cpu:"Dimensity 9400", ram:"16 GB", storage:"512 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"50 + 50 + 50 + 50 MP",
 battery:"5,910 mAh", os:"Android",
 network:"5G", rating:"9.6/10",
 description:"สมาร์ตโฟนระดับเรือธงที่โดดเด่นด้านกล้องและประสิทธิภาพ"
},
{
 id:19, brand:"OPPO", name:"A5 Pro 5G",
 image:phoneImages.OPPOA5Pro,
 price:7999, cpu:"Dimensity 6300", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว LCD", camera:"50 + 2 MP",
 battery:"5,800 mAh", os:"Android",
 network:"5G", rating:"8.5/10",
 description:"มือถือสำหรับการใช้งานประจำวัน พร้อมแบตเตอรี่ขนาดใหญ่"
},
{
 id:20, brand:"vivo", name:"X200 Pro",
 image:phoneImages.VivoX200Pro,
 price:39999, cpu:"Dimensity 9400", ram:"16 GB", storage:"512 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"50 + 200 + 50 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.7/10",
 description:"มือถือเรือธงที่เน้นการถ่ายภาพด้วยกล้อง ZEISS"
},
{
 id:21, brand:"vivo", name:"Y39 5G",
 image:phoneImages.VivoY39,
 price:7999, cpu:"Snapdragon 4 Gen 2", ram:"8 GB", storage:"256 GB",
 screen:"6.68 นิ้ว LCD", camera:"50 + 2 MP",
 battery:"6,500 mAh", os:"Android",
 network:"5G", rating:"8.4/10",
 description:"มือถือระดับเริ่มต้นที่เน้นแบตเตอรี่ขนาดใหญ่"
},
{
 id:22, brand:"iQOO", name:"iQOO 13",
 image:phoneImages.iQOO13,
 price:29900, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"256 GB",
 screen:"6.82 นิ้ว AMOLED", camera:"50 + 50 + 50 MP",
 battery:"6,150 mAh", os:"Android",
 network:"5G", rating:"9.5/10",
 description:"สมาร์ตโฟนที่เน้นประสิทธิภาพและประสบการณ์เล่นเกม"
},
{
 id:23, brand:"HONOR", name:"HONOR Magic7 Pro",
 image:phoneImages.HONORMagic7Pro,
 price:39990, cpu:"Snapdragon 8 Elite", ram:"12 GB", storage:"512 GB",
 screen:"6.8 นิ้ว OLED", camera:"50 + 200 + 50 MP",
 battery:"5,270 mAh", os:"Android",
 network:"5G", rating:"9.6/10",
 description:"มือถือเรือธงที่โดดเด่นด้านกล้อง หน้าจอ และ AI"
},
{
 id:24, brand:"HUAWEI", name:"Pura 70 Ultra",
 image:phoneImages.HUAWEIPura70Ultra,
 price:39990, cpu:"Kirin 9010", ram:"16 GB", storage:"512 GB",
 screen:"6.8 นิ้ว OLED", camera:"50 + 40 + 50 MP",
 battery:"5,200 mAh", os:"EMUI",
 network:"4G", rating:"9.3/10",
 description:"สมาร์ตโฟนที่เน้นเทคโนโลยีกล้องและการถ่ายภาพ"
},
{
 id:25, brand:"Infinix", name:"GT 30 Pro",
 image:phoneImages.InfinixGT30Pro,
 price:9999, cpu:"Dimensity 8350 Ultimate", ram:"8 GB", storage:"256 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"108 + 8 MP",
 battery:"5,500 mAh", os:"Android",
 network:"5G", rating:"8.9/10",
 description:"มือถือดีไซน์เกมมิ่ง พร้อมฟีเจอร์ที่เหมาะสำหรับการเล่นเกม"
},
{
 id:26, brand:"Motorola", name:"Edge 60 Pro",
 image:phoneImages.MotorolaEdge60Pro,
 price:17990, cpu:"Dimensity 8350 Extreme", ram:"12 GB", storage:"256 GB",
 screen:"6.7 นิ้ว pOLED", camera:"50 + 50 + 10 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.0/10",
 description:"สมาร์ตโฟนดีไซน์พรีเมียม หน้าจอสวย และกล้องหลากหลายระยะ"
},
  
{
 id:27, brand:"Apple", name:"iPhone 17",
 image:phoneImages.iphone17,
 price:29900, cpu:"A19", ram:"8 GB", storage:"256 GB",
 screen:"6.3 นิ้ว OLED", camera:"48 + 48 MP",
 battery:"ประมาณ 3,692 mAh", os:"iOS",
 network:"5G", rating:"9.3/10",
 description:"iPhone รุ่นใหม่ที่เน้นประสิทธิภาพ กล้อง และการใช้งานทั่วไป"
},
{
 id:28, brand:"Apple", name:"iPhone 17 Pro",
 image:phoneImages.iphone17Pro,
 price:39900, cpu:"A19 Pro", ram:"12 GB", storage:"256 GB",
 screen:"6.3 นิ้ว OLED", camera:"48 + 48 + 48 MP",
 battery:"ประมาณ 3,988 mAh", os:"iOS",
 network:"5G", rating:"9.6/10",
 description:"สมาร์ตโฟนระดับโปรสำหรับการถ่ายภาพและการใช้งานประสิทธิภาพสูง"
},
{
 id:29, brand:"Samsung", name:"Galaxy S25 FE",
 image:phoneImages.galaxyS25FE,
 price:21900, cpu:"Exynos 2400", ram:"8 GB", storage:"256 GB",
 screen:"6.7 นิ้ว AMOLED", camera:"50 + 12 + 8 MP",
 battery:"4,900 mAh", os:"Android",
 network:"5G", rating:"9.0/10",
 description:"มือถือระดับพรีเมียมที่เน้นหน้าจอและกล้อง"
},
{
 id:30, brand:"Samsung", name:"Galaxy A36 5G",
 image:phoneImages.galaxyA36,
 price:11999, cpu:"Snapdragon 6 Gen 3", ram:"8 GB", storage:"256 GB",
 screen:"6.7 นิ้ว AMOLED", camera:"50 + 8 + 5 MP",
 battery:"5,000 mAh", os:"Android",
 network:"5G", rating:"8.6/10",
 description:"มือถือระดับกลางสำหรับการใช้งานทั่วไป"
},
{
 id:31, brand:"Samsung", name:"Galaxy A26 5G",
 image:phoneImages.galaxyA26,
 price:8999, cpu:"Exynos 1380", ram:"8 GB", storage:"256 GB",
 screen:"6.7 นิ้ว AMOLED", camera:"50 + 8 + 2 MP",
 battery:"5,000 mAh", os:"Android",
 network:"5G", rating:"8.5/10",
 description:"สมาร์ตโฟนราคาประหยัดพร้อมหน้าจอ AMOLED"
},
{
 id:32, brand:"Xiaomi", name:"Redmi Note 14 5G",
 image:phoneImages.RedmiNote14,
 price:7999, cpu:"Dimensity 7025 Ultra", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"108 + 8 + 2 MP",
 battery:"5,110 mAh", os:"Android",
 network:"5G", rating:"8.6/10",
 description:"มือถือคุ้มค่าที่เน้นกล้องและหน้าจอ"
},
{
 id:33, brand:"Xiaomi", name:"Redmi 14C",
 image:phoneImages.Redmi14C,
 price:3999, cpu:"Helio G81 Ultra", ram:"8 GB", storage:"256 GB",
 screen:"6.88 นิ้ว LCD", camera:"50 MP",
 battery:"5,160 mAh", os:"Android",
 network:"4G", rating:"8.0/10",
 description:"มือถือระดับเริ่มต้นสำหรับการใช้งานประจำวัน"
},
{
 id:34, brand:"Xiaomi", name:"POCO M7 Pro 5G",
 image:phoneImages.POCOM7Pro,
 price:6999, cpu:"Dimensity 7025 Ultra", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"50 + 2 MP",
 battery:"5,110 mAh", os:"Android",
 network:"5G", rating:"8.5/10",
 description:"มือถือราคาคุ้มค่าสำหรับความบันเทิง"
},
{
 id:35, brand:"OPPO", name:"Reno14 5G",
 image:phoneImages.OPPOReno14,
 price:17999, cpu:"Dimensity 8350", ram:"12 GB", storage:"256 GB",
 screen:"6.59 นิ้ว AMOLED", camera:"50 + 50 + 8 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.0/10",
 description:"มือถือเน้นถ่ายภาพบุคคลและดีไซน์ทันสมัย"
},
{
 id:36, brand:"OPPO", name:"A5 5G",
 image:phoneImages.OPPOA5,
 price:5999, cpu:"Dimensity 6300", ram:"6 GB", storage:"128 GB",
 screen:"6.67 นิ้ว LCD", camera:"50 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"8.3/10",
 description:"สมาร์ตโฟนสำหรับใช้งานทั่วไปและแบตเตอรี่ความจุสูง"
},
{
 id:37, brand:"vivo", name:"V60 5G",
 image:phoneImages.VivoV60,
 price:15999, cpu:"Snapdragon 7 Gen 4", ram:"12 GB", storage:"256 GB",
 screen:"6.77 นิ้ว AMOLED", camera:"50 + 50 + 8 MP",
 battery:"6,500 mAh", os:"Android",
 network:"5G", rating:"9.1/10",
 description:"มือถือเน้นการถ่ายภาพและการใช้งานตลอดวัน"
},
{
 id:38, brand:"vivo", name:"Y29 5G",
  image:phoneImages.VivoY29,
 price:6999, cpu:"Dimensity 6300", ram:"8 GB", storage:"256 GB",
 screen:"6.68 นิ้ว LCD", camera:"50 + 0.08 MP",
 battery:"5,500 mAh", os:"Android",
 network:"5G", rating:"8.2/10",
 description:"มือถือราคาประหยัดสำหรับการใช้งานประจำวัน"
},
{
 id:39, brand:"realme", name:"realme GT 7",
   image:phoneImages.RealmeGT7,
 price:21999, cpu:"Dimensity 9400e", ram:"12 GB", storage:"256 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"50 + 8 MP",
 battery:"7,000 mAh", os:"Android",
 network:"5G", rating:"9.3/10",
 description:"มือถือประสิทธิภาพสูงพร้อมแบตเตอรี่ขนาดใหญ่"
},
{
 id:40, brand:"realme", name:"realme 14 5G",
  image:phoneImages.Realme14,
 price:10999, cpu:"Snapdragon 6 Gen 4", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว AMOLED", camera:"50 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"8.7/10",
 description:"มือถือเน้นความคุ้มค่าและแบตเตอรี่"
},
{
 id:41, brand:"HONOR", name:"HONOR 400",
  image:phoneImages.HONOR400,
 price:14999, cpu:"Snapdragon 7 Gen 3", ram:"12 GB", storage:"256 GB",
 screen:"6.55 นิ้ว AMOLED", camera:"200 + 12 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.0/10",
 description:"มือถือที่โดดเด่นด้านกล้องความละเอียดสูง"
},
{
 id:42, brand:"HONOR", name:"HONOR X9c",
  image:phoneImages.HONORX9c,
 price:10999, cpu:"Snapdragon 6 Gen 1", ram:"12 GB", storage:"256 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"108 + 5 MP",
 battery:"6,600 mAh", os:"Android",
 network:"5G", rating:"8.8/10",
 description:"มือถือที่เน้นความทนทานและแบตเตอรี่"
},
{
 id:43, brand:"HUAWEI", name:"nova 13 Pro",
  image:phoneImages.HUAWEINova13Pro,
 price:19990, cpu:"Kirin 8000", ram:"12 GB", storage:"512 GB",
 screen:"6.76 นิ้ว OLED", camera:"50 + 12 + 8 MP",
 battery:"5,000 mAh", os:"EMUI",
 network:"4G", rating:"8.9/10",
 description:"มือถือเน้นการถ่ายภาพบุคคลและกล้องหน้า"
},
{
 id:44, brand:"Infinix", name:"NOTE 50 Pro",
  image:phoneImages.InfinixNote50Pro,
 price:8999, cpu:"Helio G100 Ultimate", ram:"8 GB", storage:"256 GB",
 screen:"6.78 นิ้ว AMOLED", camera:"50 + 8 MP",
 battery:"5,200 mAh", os:"Android",
 network:"4G", rating:"8.6/10",
 description:"มือถือราคาคุ้มค่าพร้อมหน้าจอ AMOLED"
},
{
 id:45, brand:"Motorola", name:"Moto G86 5G",
  image:phoneImages.MotorolaMotoG86,
 price:9999, cpu:"Dimensity 7300", ram:"8 GB", storage:"256 GB",
 screen:"6.67 นิ้ว pOLED", camera:"50 + 8 MP",
 battery:"5,200 mAh", os:"Android",
 network:"5G", rating:"8.6/10",
 description:"มือถือหน้าจอสวยและเหมาะกับการใช้งานทั่วไป"
},
{
 id:46, brand:"OnePlus", name:"OnePlus 13",
  image:phoneImages.OnePlus13,
 price:32999, cpu:"Snapdragon 8 Elite", ram:"16 GB", storage:"512 GB",
 screen:"6.82 นิ้ว AMOLED", camera:"50 + 50 + 50 MP",
 battery:"6,000 mAh", os:"Android",
 network:"5G", rating:"9.6/10",
 description:"มือถือเรือธงที่เน้นประสิทธิภาพ กล้อง และการเล่นเกม"
}

];