export const CRITERIA_VERSION = '2026-12-14-v1';
export interface Criterion { id: string; en: string; ur: string }
export const submitCriteria: Criterion[] = [
  { id: 'resolution', en: 'My video is 1080p or higher.', ur: 'میری ویڈیو 1080p یا اس سے زیادہ ہے۔' },
  { id: 'original', en: 'This is my own original footage and I own the rights to it.', ur: 'یہ میری اپنی اصل فوٹیج ہے اور اس کے حقوق میرے پاس ہیں۔' },
  { id: 'copyright', en: 'No copyrighted music, logos, trademarks, downloaded or copied content.', ur: 'کوئی کاپی رائٹ موسیقی، لوگو، ٹریڈ مارک، ڈاؤن لوڈ شدہ یا نقل شدہ مواد نہیں ہے۔' },
  { id: 'people', en: 'No minors and no famous people. Everyone filmed has given permission.', ur: 'کوئی نابالغ اور کوئی مشہور شخص نہیں ہے۔ جن لوگوں کو فلمایا گیا ہے انہوں نے اجازت دی ہے۔' },
  { id: 'quality', en: 'Video is clear and steady, with hands/workspace visible where the task requires it.', ur: 'ویڈیو صاف اور مستحکم ہے، اور جہاں ٹاسک چاہتا ہے وہاں ہاتھ/کام کی جگہ نظر آتی ہے۔' },
  { id: 'real', en: 'It is a real activity — not staged, fake, unsafe or illegal.', ur: 'یہ اصل سرگرمی ہے — بناوٹی، جعلی، غیر محفوظ یا غیر قانونی نہیں۔' },
  { id: 'license', en: 'I give EarnHub permission to submit and license this footage to AI training buyers.', ur: 'میں EarnHub کو اجازت دیتا ہوں کہ یہ فوٹیج AI ٹریننگ خریداروں کو جمع کروائے اور لائسنس کرے۔' },
  { id: 'earning', en: 'I understand earning happens only if ALL criteria are 100% met AND a buyer approves/licenses the footage. Payment comes after buyer approval — income is not guaranteed.', ur: 'میں سمجھتا ہوں کہ کمائی صرف تب ہوگی جب تمام شرائط 100% پوری ہوں اور خریدار فوٹیج منظور/لائسنس کرے۔ ادائیگی خریدار کی منظوری کے بعد ہوگی — آمدنی کی کوئی گارنٹی نہیں۔' },
];
