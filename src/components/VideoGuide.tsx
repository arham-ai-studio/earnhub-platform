'use client';
import { useApp } from '@/components/Providers';

const guide = {
  en: {
    title: 'Video Guide — How Your Video Must Look',
    sub: 'Follow this 100%. Earning only if ALL criteria are met AND a buyer approves/licenses your footage. Payment after buyer approval.',
    specs: [
      ['Resolution', '1080p or higher (1440p / 4K also accepted). 720p will be rejected.'],
      ['Orientation', 'Landscape (horizontal, 16:9) preferred. Keep the phone sideways.'],
      ['Camera', 'Steady camera: tripod, fixed mount, or head/chest-mount POV. No shaking, no walking around with phone in hand.'],
      ['Light', 'Good, clear light. Face the activity towards light; avoid dark/blurry video.'],
      ['Hands + workspace', 'Both hands and the workspace must stay visible where the task requires it (cooking, chores, trade work).'],
      ['Real activity', 'Real activity from start to finish — e.g. cooking a full dish, cleaning a full room. No acting, no staged/fake scenes.'],
      ['Length', 'Minimum 10 minutes per clip recommended; longer raw footage (30–60+ minutes) is stronger. A 5+ hour archive is best for buyers.'],
      ['No editing', 'No cuts, no filters, no text, no music, no logos/trademarks, no watermarks. Raw original video only.'],
      ['People', 'No minors, no famous people. Anyone filmed must give permission first.'],
      ['Audio', 'Clean natural audio. No copyrighted music/songs playing in the background.'],
      ['File / link', 'Send a viewable link: Google Drive (anyone with link can view), YouTube unlisted, or Dropbox. Original file quality — do not compress via WhatsApp.'],
    ],
    doTitle: 'DO ✓',
    dos: ['Film real cooking/cleaning/work from start to finish', 'Keep hands + workspace in frame', 'Use tripod or head-mount, good light, landscape', 'Send original 1080p+ file link'],
    dontTitle: "DON'T ✗",
    donts: ['Downloaded, copied or other people\u2019s videos', 'Music, filters, text, logos or watermarks', 'Minors, famous people, or people without permission', 'Shaky, dark, vertical or 720p video', 'Staged, fake, unsafe or illegal activity'],
  },
  ur: {
    title: 'ویڈیو گائیڈ — آپ کی ویڈیو کیسی ہونی چاہیے',
    sub: 'اس پر 100% عمل کریں۔ کمائی صرف تب جب تمام شرائط پوری ہوں اور خریدار فوٹیج منظور/لائسنس کرے۔ ادائیگی خریدار کی منظوری کے بعد۔',
    specs: [
      ['ریزولوشن', '1080p یا زیادہ (1440p / 4K بھی قبول)۔ 720p مسترد ہو جائے گی۔'],
      ['سمت', 'لینڈ اسکیپ (افقی، 16:9) بہتر ہے۔ فون کو ترچھا رکھیں۔'],
      ['کیمرہ', 'مستحکم کیمرہ: ٹرائی پوڈ، فکسڈ ماؤنٹ، یا سر/سینے پر لگا POV۔ ہلنا نہیں، ہاتھ میں فون لے کر گھومنا نہیں۔'],
      ['روشنی', 'اچھی صاف روشنی۔ سرگرمی روشنی کی طرف ہو؛ اندھیری/دھندلی ویڈیو نہ ہو۔'],
      ['ہاتھ + کام کی جگہ', 'جہاں ٹاسک چاہتا ہے وہاں دونوں ہاتھ اور کام کی جگہ نظر آتی رہے (کھانا، گھر کے کام، ہنر کا کام)۔'],
      ['اصل سرگرمی', 'شروع سے آخر تک اصل سرگرمی — مثلاً پورا کھانا پکانا، پورا کمرہ صاف کرنا۔ اداکاری یا بناوٹی منظر نہیں۔'],
      ['دورانیہ', 'فی کلپ کم از کم 10 منٹ تجویز ہے؛ لمبی خام فوٹیج (30–60+ منٹ) زیادہ مضبوط ہے۔ 5+ گھنٹے کا ذخیرہ خریداروں کے لیے بہترین ہے۔'],
      ['ایڈیٹنگ نہیں', 'کوئی کٹ، فلٹر، متن، موسیقی، لوگو/ٹریڈ مارک یا واٹر مارک نہیں۔ صرف خام اصل ویڈیو۔'],
      ['لوگ', 'کوئی نابالغ، کوئی مشہور شخص نہیں۔ جسے فلمائیں اس کی پہلے اجازت لیں۔'],
      ['آواز', 'صاف قدرتی آواز۔ پس منظر میں کاپی رائٹ موسیقی/گانے نہ چلیں۔'],
      ['فائل / لنک', 'دیکھنے کے قابل لنک بھیجیں: گوگل ڈرائیو (لنک والا کوئی بھی دیکھ سکے)، یوٹیوب ان لسٹڈ، یا ڈراپ باکس۔ اصل کوالٹی — واٹس ایپ سے کمپریس نہ کریں۔'],
    ],
    doTitle: 'یہ کریں ✓',
    dos: ['اصل کھانا/صفائی/کام شروع سے آخر تک فلمائیں', 'ہاتھ + کام کی جگہ فریم میں رکھیں', 'ٹرائی پوڈ یا ہیڈ ماؤنٹ، اچھی روشنی، لینڈ اسکیپ', 'اصل 1080p+ فائل کا لنک بھیجیں'],
    dontTitle: 'یہ نہ کریں ✗',
    donts: ['ڈاؤن لوڈ شدہ، نقل شدہ یا دوسروں کی ویڈیوز', 'موسیقی، فلٹر، متن، لوگو یا واٹر مارک', 'نابالغ، مشہور لوگ، یا بغیر اجازت لوگ', 'ہلتی ہوئی، اندھیری، عمودی یا 720p ویڈیو', 'بناوٹی، جعلی، غیر محفوظ یا غیر قانونی سرگرمی'],
  },
};

export default function VideoGuide() {
  const { lang } = useApp();
  const g = guide[lang];
  return (
    <section aria-label={g.title} className="border-2 border-green-600 rounded-3xl bg-white p-5 md:p-8">
      <h2 className="text-2xl md:text-3xl font-extrabold">{g.title}</h2>
      <p className="text-neutral-600 mt-2 font-medium">{g.sub}</p>
      <figure className="mt-6">
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-video max-w-3xl">
          <video className="w-full h-full object-cover" controls muted loop playsInline preload="metadata"
            aria-label="Sample video: hands cooking on a stove, landscape 1080p"
            src="https://videos.pexels.com/video-files/10432191/10432191-hd_1920_1080_30fps.mp4" />
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full pointer-events-none">SAMPLE — {lang === 'ur' ? 'ایسی ویڈیو چاہیے' : 'aisi video chahiye'}</span>
        </div>
        <figcaption className="mt-3 text-sm text-neutral-600 max-w-3xl">
          <b>{lang === 'ur' ? 'نمونہ:' : 'Sample:'}</b> {lang === 'ur'
            ? '1080p لینڈ اسکیپ، ہاتھ اور کام کی جگہ نظر آ رہی ہے، کیمرہ مستحکم، اچھی روشنی، کوئی لوگو/متن/موسیقی نہیں، اصل کھانا پکانے کی سرگرمی۔ (مفت اسٹاک ویڈیو: RDNE Stock project / Pexels)'
            : '1080p landscape, hands + workspace visible, steady camera, good light, no logo/text/music, real cooking activity. (Free stock sample: RDNE Stock project / Pexels)'}
        </figcaption>
        <ul className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
          {['1080p','Landscape 16:9',lang==='ur'?'ہاتھ نظر آ رہے ہیں':'Hands visible',lang==='ur'?'مستحکم کیمرہ':'Steady camera',lang==='ur'?'کوئی لوگو/موسیقی نہیں':'No logo / no music'].map(x=><li key={x} className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full">✓ {x}</li>)}
        </ul>
      </figure>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mt-6">
        {g.specs.map(([k, v]) => (
          <div key={k} className="border-b border-neutral-200 pb-3">
            <p className="font-extrabold">{k}</p>
            <p className="text-neutral-600 text-sm mt-1 leading-6">{v}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
          <h3 className="font-extrabold text-green-800">{g.doTitle}</h3>
          <ul className="mt-3 grid gap-2 text-sm text-neutral-700">
            {g.dos.map((d) => <li key={d} className="flex gap-2"><span className="text-green-700 font-bold">✓</span><span>{d}</span></li>)}
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
          <h3 className="font-extrabold text-red-800">{g.dontTitle}</h3>
          <ul className="mt-3 grid gap-2 text-sm text-neutral-700">
            {g.donts.map((d) => <li key={d} className="flex gap-2"><span className="text-red-700 font-bold">✗</span><span>{d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
