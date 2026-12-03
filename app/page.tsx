import Link from 'next/link';

export default function Home() {
  const rooms = [
    { title: 'غرفة الجمال والموضة', host: 'سارة', viewers: 1248 },
    { title: 'تحدي الألعاب', host: 'نور', viewers: 892 },
    { title: 'جلسة موسيقى حية', host: 'زياد', viewers: 645 },
    { title: 'مناقشات عامة', host: 'فارس', viewers: 319 },
  ];
  return (
    <main>
      <nav><Link className="brand" href="/"><b>AD</b><span>TikOverlay</span></Link><div className="navlinks"><Link href="/live-room">الغرف المباشرة</Link><Link href="/login">تسجيل الدخول</Link><Link className="join" href="/register">إنشاء حساب</Link></div></nav>
      <section className="hero"><div><span className="eyebrow">البث المباشر قريب منك</span><h1>انضم إلى الغرف، شارك اللحظة، <em>واجعلها لا تُنسى.</em></h1><p>اكتشف مجتمعًا نابضًا بالحياة، شوّق جمهورك، وتواصل مباشرة.</p><div className="actions"><Link className="primary" href="/live-room">استكشف الغرف ←</Link><Link className="secondary" href="/register">ابدأ البث</Link></div></div><div className="visual"><div className="orb"></div><div className="card"><div className="live">● مباشر</div><div className="avatar">AD</div><strong>استوديو AD</strong><small>1,248 مشاهدًا</small></div></div></section>
      <section className="rooms"><div className="sectionTitle"><div><span>الاكتشاف</span><h2>غرف مباشرة الآن</h2></div><Link href="/live-room">عرض الكل</Link></div><div className="grid">{rooms.map((room, i) => <article key={i}><div className="cover"><span>● مباشر</span><b>{room.viewers.toLocaleString('ar')}</b></div><h3>{room.title}</h3><p>{room.host} <i>AD</i></p></article>)}</div></section>
    </main>
  );
}
