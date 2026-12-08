import ratingData from './nearby-ratings.json';
import { nearbyPlanning } from './nearby-planning';
import { nearbyEditorial } from './nearby-editorial';
import type { GuidePage } from './guide-pages';
import imageData from './nearby-images.json';

const rawalpindi = 'راولپنڈی';
const islamabad = 'اسلام آباد';
const taxila = 'ٹیکسلا';

type PlaceEntry = [slug: string, name: string, heading: string, city: string, intro: string, access: string, photo: string];
const entries: PlaceEntry[] = [
  ['rawat-fort', 'Rawat Fort', 'قلعہ روات', rawalpindi, 'پتھریلی فصیل، محرابی دروازے اور اندرونی صحن روات کے قدیم پڑاؤ کی ساخت دکھاتے ہیں۔', 'جی ٹی روڈ پر روات پہنچ کر قلعے کے مرکزی دروازے کا رخ کریں۔', 'دروازے کے باہر سے محراب اور فصیل ایک فریم میں لیں۔'],
  ['raja-bazaar', 'Raja Bazaar', 'راجہ بازار', rawalpindi, 'پرانے شہر کی تنگ تجارتی گلیوں میں کپڑے، گھریلو سامان اور روزمرہ خریداری کی الگ قطاریں ہیں۔', 'گاڑی بازار کے کنارے چھوڑیں اور آخری حصہ پیدل طے کریں۔', 'کشادہ موڑ سے دکانوں کی قطار دیکھیں اور راہگیروں کا راستہ کھلا رکھیں۔'],
  ['rawalpindi-railway-station', 'Rawalpindi railway station', 'راولپنڈی ریلوے اسٹیشن', rawalpindi, 'صدر کے قریب تاریخی ریلوے عمارت آج بھی مسافروں کی آمد و رفت کا مرکز ہے۔', 'صدر سے مرکزی مسافر دروازے کی طرف جائیں اور پلیٹ فارم کے لیے اسٹیشن کے ضابطے دیکھیں۔', 'عوامی جانب سے عمارت کا اگواڑا دیکھیں۔'],
  ['golra-railway-museum', 'Golra Sharif Railway Museum', 'گولڑہ ریلوے عجائب گھر', islamabad, 'پرانے انجن، بوگیاں اور اسٹیشن کے اوزار خطے میں ریلوے سفر کی تاریخ سے جوڑتے ہیں۔', 'گولڑہ شریف کے تاریخی اسٹیشن تک گاڑی سے جائیں۔', 'مجاز پلیٹ فارم سے انجن اور اسٹیشن کی چھت ساتھ دیکھیں۔'],
  ['taxila-museum', 'Taxila Museum', 'ٹیکسلا عجائب گھر', taxila, 'گندھارا کے مجسمے اور کھدائی سے ملنے والے نوادرات آس پاس کے آثار کو تاریخی ترتیب میں سمجھاتے ہیں۔', 'ٹیکسلا شہر میں آثار کی طرف نکلنے سے پہلے عجائب گھر رکیں۔', 'عمارت کا بیرونی منظر لیں اور اندر نمائش کے اصول پڑھیں۔'],
  ['sirkap', 'Sirkap', 'سرکپ', taxila, 'مرکزی گلی، شہری بلاک اور دو سروں والے عقاب کا اسٹوپا قدیم شہر کا نقشہ سمجھنے میں مدد دیتے ہیں۔', 'ٹیکسلا عجائب گھر سے سرکپ کے الگ داخلی مقام تک گاڑی رکھیں۔', 'مرکزی گلی کے کنارے سے کھدائی کی دیواروں کی قطار دیکھیں۔'],
  ['jaulian', 'Jaulian Buddhist Monastery', 'جولیاں', taxila, 'ٹیلے پر بدھ خانقاہ کے کمرے اور چھوٹی عبادتی تعمیرات ایک ساتھ نظر آتی ہیں۔', 'جولیاں کے داخلی مقام پر اتر کر آخری چڑھائی پیدل طے کریں۔', 'مقررہ راستے کی اونچی جانب سے آثار کی ترتیب دیکھیں۔'],
  ['dharmarajika', 'Dharmarajika Stupa', 'دھرم راجیکا اسٹوپا', taxila, 'مرکزی گول اسٹوپا کے چاروں طرف چھوٹی عبادتی تعمیرات قدیم زیارت گاہ کا پھیلاؤ دکھاتی ہیں۔', 'ٹیکسلا سے دھرم راجیکا کے الگ داخلی مقام تک گاڑی سے جائیں۔', 'مرکزی گول ساخت اور گرد کے آثار ایک وسیع فریم میں لیں۔'],
  ['mohra-moradu', 'Mohra Moradu', 'موہرا مرادو', taxila, 'خانقاہی کمروں اور اسٹوپا کی الگ ترتیب بدھ عبادت اور رہائش کے تعلق کو واضح کرتی ہے۔', 'آثار کے دورے کے لیے گاڑی رکھیں اور موہرا مرادو کا الگ پن لگائیں۔', 'مقررہ راستے سے کمروں کا فرشی نقشہ دیکھیں۔'],
  ['bhamala', 'Bhamala Stupa', 'بھمالہ اسٹوپا', 'خان پور، ہری پور', 'بھمالہ کے بدھ آثار کی نمایاں پہچان صلیبی منصوبے والا اسٹوپا ہے۔', 'خان پور سے بھمالہ کے آثار تک الگ زمینی راستہ رکھیں۔', 'مجاز پیدل راستے سے اسٹوپا کے بازو ایک زاویے میں دیکھیں۔'],
  ['khanpur-dam', 'Khanpur Dam', 'خان پور ڈیم', 'خان پور، ہری پور', 'پہاڑی کناروں کے درمیان پھیلا ذخیرۂ آب خان پور کا مرکزی منظر ہے۔', 'خان پور پہنچ کر مجاز عوامی کنارے یا اپنی سرگرمی کے آپریٹر کا مخصوص پن منتخب کریں۔', 'خشک مجاز کنارے سے پانی اور پہاڑیوں کو ایک فریم میں لیں۔'],
  ['faisal-mosque', 'Faisal Mosque', 'فیصل مسجد', islamabad, 'خیمہ نما مرکزی عمارت اور چار باریک مینار مارگلہ کے دامن میں مسجد کی پہچان ہیں۔', 'سیکٹر ای ۸ میں زائرین والے داخلی راستے پر اتریں اور نماز کے اوقات کا خیال رکھیں۔', 'صحن کے مجاز کنارے سے مینار اور پہاڑ ساتھ دیکھیں۔'],
  ['pakistan-monument', 'Pakistan Monument', 'یادگار پاکستان', islamabad, 'کھلتی پنکھڑیوں کی طرح بنی یادگار میں تاریخی کردار اور عمارتیں نقش ہیں۔', 'شکر پڑیاں کی پہاڑی سڑک سے یادگار کی اپنی پارکنگ کا رخ کریں۔', 'صحن کے کنارے سے سب پنکھڑیوں کی مشترکہ شکل دیکھیں۔'],
  ['lok-virsa', 'Lok Virsa Heritage Museum', 'لوک ورثہ عجائب گھر', islamabad, 'ملک کے مختلف خطوں کے لباس، دستکاری اور رہن سہن کو گیلریوں کے منظرناموں میں دیکھیں۔', 'شکر پڑیاں میں لوک ورثہ کے اپنے داخلی دروازے کو منزل بنائیں۔', 'بیرونی صحن کا منظر لیں اور اندر فوٹوگرافی کی ہدایات دیکھیں۔'],
  ['natural-history-museum', 'Pakistan Museum of Natural History', 'قدرتی تاریخ کا عجائب گھر', islamabad, 'جانداروں، چٹانوں اور قدرتی ماحول کی نمائشیں بچوں کے ساتھ موضوع وار دیکھیں۔', 'شکر پڑیاں میں قدرتی تاریخ کے عجائب گھر کا مخصوص گیٹ منتخب کریں۔', 'نمائش کی تصویری ہدایات سے آغاز کریں۔'],
  ['shakarparian', 'Shakarparian', 'شکر پڑیاں', islamabad, 'پہاڑی پر موجود راستوں سے شہر اور اس کی سبز ڈھلوانوں کی تہیں نظر آتی ہیں۔', 'شکر پڑیاں کی نظارہ گاہ کا پن چنیں اور یادگار کے لیے الگ وقت رکھیں۔', 'کھلے منظر سے شہر اور درخت ساتھ فریم کریں۔'],
  ['rose-and-jasmine-garden', 'Rose and Jasmine Garden', 'گلاب اور چنبیلی کا باغ', islamabad, 'پھولوں کی کیاریوں اور باغی گزرگاہوں کا مختصر چکر موسمی رنگ دیکھنے کا موقع دیتا ہے۔', 'شکر پڑیاں کے قریب باغ کے الگ داخلے تک جائیں۔', 'پگڈنڈی پر رہ کر سامنے کی کیاری اور پیچھے درخت دیکھیں۔'],
  ['lake-view-park', 'Lake View Park', 'لیک ویو پارک', islamabad, 'راول جھیل کے قریب اس پارک میں تفریحی چہل قدمی اور پانی کا منظر ایک پڑاؤ میں ملتے ہیں۔', 'مری روڈ سے لیک ویو پارک کے گیٹ تک جائیں۔', 'پارک کے مجاز کنارے سے جھیل اور دوسری سمت کا ساحل دیکھیں۔'],
  ['rawal-lake', 'Rawal Lake', 'راول جھیل', islamabad, 'دریائے کورنگ کے ذخیرے کا کھلا پانی اور دور کی پہاڑیاں جھیل کے منظر کا مرکز ہیں۔', 'مجاز عوامی مقام چنیں اور واپسی کے لیے وہی پن محفوظ رکھیں۔', 'خشک کنارے سے پانی پر پہاڑیوں کا عکس دیکھیں۔'],
  ['fatima-jinnah-park', 'Fatima Jinnah Park F-9', 'فاطمہ جناح پارک', islamabad, 'سیکٹر ایف ۹ کے وسیع سبز میدان اور راستے مختصر یا لمبی شہری واک کے لیے موزوں ہیں۔', 'ایف ۹ کے اس گیٹ پر اتریں جو واپسی کے راستے کے قریب ہو۔', 'لان کے کنارے سے آسمان اور درختوں کی قطار دیکھیں۔'],
  ['daman-e-koh', 'Daman-e-Koh', 'دامن کوہ', islamabad, 'مارگلہ کی ڈھلوان پر نظارہ گاہ سے اسلام آباد کا شہری گرڈ اور درختوں کی پٹیاں دیکھی جا سکتی ہیں۔', 'مارگلہ کی پہاڑی سڑک سے دامن کوہ کے مخصوص مقام تک جائیں۔', 'ریلنگ کے اندر سے شہر کی سمت وسیع فریم لیں۔'],
  ['saidpur-village', 'Saidpur Village', 'سید پور گاؤں', islamabad, 'پہاڑی آبادی میں پرانے احاطوں اور آج کے ریستورانوں کے بیچ مختصر پیدل چکر رکھیں۔', 'گاؤں کے داخلے پر اتر کر اندر کی گلیاں پیدل دیکھیں۔', 'عوامی گزرگاہ سے قدیم اگواڑے دیکھیں اور نجی احاطے کا احترام کریں۔'],
  ['shah-allah-ditta', 'Shah Allah Ditta Caves', 'شاہ اللہ دتہ کے غار', islamabad, 'پرانے درختوں کے پاس چٹانی دہانے مارگلہ کے مغربی دامن کی نمایاں ساخت ہیں۔', 'گاؤں کے نقشے سے غاروں کے مخصوص داخلی مقام کی طرف جائیں۔', 'کھلی گزرگاہ سے چٹان دیکھیں اور اندھیرے حصوں میں نہ جائیں۔'],
  ['margalla-trail-3', 'Margalla Hills Trail 3', 'مارگلہ ٹریل ۳', islamabad, 'اس راستے کی چڑھائی کم فاصلے میں بلندی بدلتی ہے، اس لیے واپسی کا وقت پہلے مقرر کریں۔', 'مارگلہ روڈ پر ٹریل ۳ کے نشان زد آغاز پر اتریں۔', 'راستے کے کشادہ موڑ سے پہاڑی ڈھلوان دیکھیں۔'],
  ['margalla-trail-5', 'Margalla Hills Trail 5', 'مارگلہ ٹریل ۵', islamabad, 'درختوں اور وادی والا راستہ مارگلہ کے شہری دامن سے پہاڑی ماحول کی طرف لے جاتا ہے۔', 'مارگلہ روڈ پر ٹریل ۵ کے اپنے آغاز کو منزل بنائیں۔', 'پگڈنڈی کے کشادہ موڑ پر رکیں اور نالے سے باہر رہیں۔'],
  ['bari-imam', 'Bari Imam Shrine', 'بری امام کا مزار', islamabad, 'نورپور شاہاں میں بری امام کا مزار زیارت اور مقامی مذہبی روایت کا مرکز ہے۔', 'نورپور شاہاں میں زائرین کے مرکزی راستے سے مزار تک پہنچیں۔', 'مجاز صحن سے عمارت دیکھیں اور زائرین کی تصویر سے پہلے اجازت لیں۔'],
  ['national-art-gallery', 'PNCA National Art Gallery', 'قومی فنون گیلری', islamabad, 'پاکستانی مصوری اور بصری فنون کو موجودہ نمائشوں کی ترتیب میں دیکھیں۔', 'سیکٹر ایف ۵ میں پاکستان نیشنل کونسل آف دی آرٹس کی عمارت پر اتریں۔', 'باہر گیلری کا اگواڑا دیکھیں اور اندر نمائش کے اصول پڑھیں۔'],
  ['gurdwara-panja-sahib', 'Gurdwara Panja Sahib', 'گردوارہ پنجہ صاحب', 'حسن ابدال', 'حسن ابدال میں پنجہ صاحب سکھ زائرین کی اہم زیارت گاہ ہے۔', 'حسن ابدال تک گاڑی سے جائیں اور زائرین والا داخلی راستہ چنیں۔', 'مجاز صحن سے عمارت دیکھیں اور مذہبی آداب اپنائیں۔'],
  ['mankiala-stupa', 'Mankiala Stupa', 'مانکیالہ اسٹوپا', rawalpindi, 'مانکیالہ کا بڑا گول اسٹوپا پوٹھوہار کے بدھ آثار کا الگ پڑاؤ ہے۔', 'راولپنڈی سے مانکیالہ گاؤں میں آثار کا مخصوص پن لگائیں۔', 'عوامی راستے سے گول ساخت کا پورا منظر لیں۔'],
  ['patriata', 'Patriata New Murree', 'پتریاٹہ', 'مری', 'جنگل اور بلند نظارے پتریاٹہ کو مری کے بازار سے الگ پہاڑی پڑاؤ بناتے ہیں۔', 'پتریاٹہ کے لیے مری کے مال روڈ کی بجائے اس کا مخصوص نقشہ لگائیں۔', 'مجاز نظارہ گاہ سے جنگل اور پہاڑوں کی تہیں دیکھیں۔'],
  ['kashmir-point', 'Kashmir Point Murree', 'کشمیر پوائنٹ', 'مری', 'پہاڑی کنارے کی مختصر چہل قدمی میں صاف دن دور کے سلسلے دکھائی دیتے ہیں۔', 'مری میں کشمیر پوائنٹ کا پن لگائیں اور تنگ سڑک سے پہلے اترنے کا مقام چنیں۔', 'مجاز کنارے سے پہاڑی سلسلوں کی تہیں فریم کریں۔'],
  ['ayub-national-park', 'Ayub National Park', 'ایوب نیشنل پارک', rawalpindi, 'کھلے سبز حصے اور تفریحی مقامات کے لیے الگ وقت رکھیں۔', 'جی ٹی روڈ کی سمت سے ایوب پارک کے اپنے گیٹ تک جائیں۔', 'عوامی راستے سے کھلے میدان اور درخت دیکھیں۔'],
  ['pakistan-army-museum', 'Pakistan Army Museum Rawalpindi', 'پاکستان آرمی میوزیم', rawalpindi, 'فوجی تاریخ کی گیلریوں اور بیرونی نمائشوں کے لیے وقت رکھیں۔', 'چھاؤنی میں عجائب گھر کے الگ گیٹ تک جائیں اور شناختی قواعد پڑھیں۔', 'بیرونی نمائش کے لیے عملے کی تصویری ہدایات اختیار کریں۔'],
  ['liaquat-bagh', 'Liaquat National Bagh', 'لیاقت باغ', rawalpindi, 'راولپنڈی کی سیاسی یادداشت سے جڑا باغ شہر کے مرکزی حصے میں ہے۔', 'مری روڈ پر لیاقت باغ جائیں یا اسی نام کے میٹروبس اسٹیشن پر اتریں۔', 'عوامی گزرگاہ سے باغ کا داخلی حصہ دیکھیں۔']
];

const original = new Set(['ayub-national-park', 'pakistan-army-museum', 'liaquat-bagh']);
const mapRegions: Record<string, string> = {
  [rawalpindi]: 'Rawalpindi, Punjab',
  [islamabad]: 'Islamabad Capital Territory',
  [taxila]: 'Taxila, Punjab',
  'خان پور، ہری پور': 'Khanpur, Haripur, Khyber Pakhtunkhwa',
  'حسن ابدال': 'Hasan Abdal, Attock, Punjab',
  'مری': 'Murree, Punjab'
};
const mapDistricts: Record<string, string> = {
  jaulian: 'Haripur, Khyber Pakhtunkhwa',
  'rawat-fort': 'Rawat, Rawalpindi, Punjab',
  'mankiala-stupa': 'Mankiala, Rawalpindi, Punjab'
};
const maps = (name: string, city: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${city}, Pakistan`)}`;
const images: Record<string, { path: string; source: string; credit?: string }> = imageData;
const heritageMuseum = 'https://lokvirsa.org.pk/museums/national-heritage-museum/';
const visitDetails: Partial<Record<string, { hours?: string; admission?: string; address: string; source: string }>> = {
  'national-art-gallery': { hours: 'گیلریاں پیر تا ہفتہ؛ اتوار بند۔ نمائش کا وقت پروگرام میں دیکھیں۔', address: 'پاکستان نیشنل کونسل آف دی آرٹس، ایف ۵/۱، اسلام آباد', source: 'https://pnca.org.pk/NAG.html' },
  'pakistan-army-museum': { hours: 'عجائب گھر کے رابطہ صفحے پر درج اوقات ۰۹:۰۰ تا ۱۶:۰۰۔', address: 'افتخار جنجوعہ روڈ، صدر چھاؤنی، راولپنڈی', source: 'https://pakarmymuseumrwp.com/contact/' },
  'ayub-national-park': { address: 'جی ٹی روڈ، راولپنڈی', source: 'https://ayubpark.com/contact/' },
  'pakistan-monument': { hours: 'ساتھ والا عجائب گھر منگل تا اتوار، صبح ۱۰ تا شام ۷۔', admission: 'عجائب گھر: مقامی بالغ ۲۰۰، طلبہ ۱۰۰، غیر ملکی ۲۰۰۰ پاکستانی روپے؛ سات سال سے کم عمر بچوں کا داخلہ مفت۔', address: 'گارڈن ایونیو، شکر پڑیاں، اسلام آباد', source: 'https://lokvirsa.org.pk/museums/pakistan-monument-museum/' },
  'taxila-museum': { hours: 'ہفتہ تا جمعرات، صبح ۹ تا شام ۴۔', admission: 'مقامی بالغ ۲۰، بچے ۱۰ اور غیر ملکی مہمان ۵۰۰ پاکستانی روپے۔', address: 'ٹیکسلا، ضلع راولپنڈی', source: 'https://taxilamuseum.punjab.gov.pk/' },
  'natural-history-museum': { hours: 'روزانہ ۹ صبح تا ۵ شام؛ جمعہ ۱۲:۳۰ تا ۲ بجے نماز کا وقفہ۔', address: 'گارڈن ایونیو، شکر پڑیاں، اسلام آباد', source: 'https://www.pmnh.gov.pk/timings/' },
  'lok-virsa': { hours: 'روزانہ ۱۰ صبح تا ۷ شام', admission: 'مقامی بالغ ۲۰۰، طلبہ ۱۰۰، غیر ملکی ۲۰۰۰ پاکستانی روپے؛ سات سال سے کم عمر بچوں کا داخلہ مفت۔', address: 'گارڈن ایونیو، شکر پڑیاں، اسلام آباد', source: heritageMuseum }
};
const parksAuthority: [string, string] = ['شعبہ پارکس، کیپیٹل ڈویلپمنٹ اتھارٹی', 'https://cda.gov.pk/environmentalProtectionCell'];
type Authority = [name: string, source: string, responsibility?: string];
const taxilaPunjab: Authority = ['محکمہ آثار قدیمہ پنجاب', 'https://whc.unesco.org/en/list/139/', 'آثار کے تحفظ اور انتظام'];
const taxilaKP: Authority = ['محکمہ آثار قدیمہ خیبر پختونخوا', 'https://whc.unesco.org/en/list/139/', 'آثار کے تحفظ اور انتظام'];
const margalla: Authority = ['اسلام آباد وائلڈ لائف مینجمنٹ بورڈ', 'https://environment.gov.pk/SiteImage/Misc/files/publications/YB%202018-19.pdf#page=136', 'نیشنل پارک کے تحفظ'];
const authorities: Partial<Record<string, Authority>> = {
  'rawat-fort': ['وفاقی محکمہ آثار قدیمہ اور عجائب گھر', 'https://pid.gov.pk/site/press_detail/24313', 'قلعے کے تحفظ و بحالی کے منصوبے'],
  'rawal-lake': ['محکمہ آبپاشی پنجاب', 'https://senate.gov.pk/uploads/documents/questions/1752552826_791.pdf#page=3', 'راول ڈیم کے انتظام'],
  'rawalpindi-railway-station': ['پاکستان ریلویز', 'https://www.pakrail.gov.pk/', 'ریلوے اسٹیشن کے انتظام'],
  'golra-railway-museum': ['پاکستان ریلویز', 'https://pid.gov.pk/site/press_detail/8237', 'ریلوے ورثے کی نمائش'],
  'taxila-museum': ['محکمہ سیاحت، آثار قدیمہ اور عجائب گھر پنجاب', 'https://taxilamuseum.punjab.gov.pk/', 'عجائب گھر اور مجموعے کی دیکھ بھال'],
  sirkap: taxilaPunjab,
  'mohra-moradu': taxilaPunjab,
  dharmarajika: taxilaPunjab,
  jaulian: taxilaKP,
  bhamala: taxilaKP,
  'khanpur-dam': ['واپڈا', 'https://wapda.gov.pk/wp-content/uploads/2025/12/Annual-Report-2022-23_compressed-latest.pdf#page=55', 'ڈیم کے آپریشن اور دیکھ بھال'],
  'margalla-trail-3': margalla,
  'margalla-trail-5': margalla,
  'gurdwara-panja-sahib': ['متروکہ وقف املاک بورڈ', 'https://etpb.gov.pk/2026/07/28/', 'گردوارے کے تحفظ اور بحالی'],

  'liaquat-bagh': ['پارکس اینڈ ہارٹیکلچر اتھارٹی، راولپنڈی', 'https://www.dawn.com/news/1973499/liaquat-bagh-loses-historic-glory-amid-encroachments', 'باغ کی بحالی کی منصوبہ بندی'],
  'ayub-national-park': ['آرمی ہیریٹیج فاؤنڈیشن', 'https://www.dawn.com/news/1506547'],
  'pakistan-army-museum': ['پاکستان آرمی میوزیم', 'https://pakarmymuseumrwp.com/'],
  'lok-virsa': ['لوک ورثہ', heritageMuseum],
  'natural-history-museum': ['پاکستان سائنس فاؤنڈیشن', 'https://www.pmnh.gov.pk/'],
  'national-art-gallery': ['پاکستان نیشنل کونسل آف دی آرٹس', 'https://pnca.org.pk/'],
  'fatima-jinnah-park': parksAuthority,
  'rose-and-jasmine-garden': parksAuthority,
  'lake-view-park': parksAuthority,
  'shakarparian': parksAuthority
};
interface RatingSnapshot {
  score: number;
  count: number;
  source: string;
  provider: string;
  map?: string;
}
const ratings: Partial<Record<string, RatingSnapshot>> = ratingData.places;
export const nearbyRatingsChecked = ratingData.checked;
const placeMapNames: Record<string, string> = {
  'bari-imam': 'Shrine Of Hazrat Bari Imam Sarkar, Nurpur Shahan',
  'liaquat-bagh': 'Liaquat Bagh Park, Murree Road',
  'pakistan-army-museum': 'Army Museum, Iftikhar Janjua Road, Saddar',
  'dharmarajika': 'Dharmarajika Stupa And Monastery',
  'bhamala': 'Bhamala Stupa, Pambala',
};
const places = new Map(entries.map(([slug, name, heading, city, intro, access, photo]) => [slug, {
  slug, name, heading, city, intro, access, photo, map: ratings[slug]?.map ?? maps(placeMapNames[slug] ?? name, mapDistricts[slug] ?? mapRegions[city] ?? city),
  rating: ratings[slug],
  image: images[slug],
  planning: nearbyPlanning[slug],
  editorial: nearbyEditorial[slug],
  visitor: visitDetails[slug],
  management: authorities[slug]
}]));

export const getNearbyPlace = (page: GuidePage) => page.section === 'nearby' ? places.get(page.slug) : undefined;

export const nearbyGuides: GuidePage[] = [...places.values()].filter(place => !original.has(place.slug)).map(place => ({
  section: 'nearby',
  slug: place.slug,
  title: `${place.heading} | ${place.name} | جناح پارک سفری گائیڈ`,
  description: place.intro,
  eyebrow: 'قریب کے مقامات',
  heading: place.heading,
  lead: place.intro,
  summary: [place.access, place.photo],
  highlights: [{ title: 'جگہ کی پہچان', body: place.intro }],
  checklist: [{ title: 'آمد اور واپسی', body: place.access }],
  faqs: [
    ...(place.editorial ? [[place.editorial[3], place.editorial[4]] as [string, string]] : []),
    ['صحیح داخلی مقام کیسے ڈھونڈوں؟', place.access],
    ['دورے میں کس حصے پر وقت دوں؟', place.intro],
    ['تصویر کے لیے کہاں رکوں؟', place.photo],
    ['تازہ جائزے کہاں ملیں گے؟', 'اسی صفحے کا مخصوص نقشہ کھولیں اور مقام کے تازہ جائزے دیکھیں۔'],
    ['اوقات اور داخلے کی قیمت کہاں دیکھوں؟', 'روانگی سے پہلے مقام کے نقشے پر درج رابطہ یا انتظامی ویب سائٹ دیکھیں۔']
  ],
  sources: [
    { label: 'مقام کا نقشہ اور جائزے', href: place.map },
    { label: 'سیاحتی معلومات', href: place.management?.[1] ?? (['sirkap', 'jaulian', 'dharmarajika', 'mohra-moradu', 'bhamala'].includes(place.slug) ? 'https://whc.unesco.org/en/list/139/' : place.slug === 'taxila-museum' ? 'https://taxilamuseum.punjab.gov.pk/' : place.city === islamabad ? 'https://www.ndma.gov.pk/public/storage/publications/April2025/kUnGmaTyToXpv9biDu29.pdf' : 'https://rawalpindi.punjab.gov.pk/important_places') }
  ],
  related: [...places.values()].filter(other => other.city === place.city && other !== place).slice(0, 3).map(other => `nearby/${other.slug}`)
}));
