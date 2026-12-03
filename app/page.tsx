import './globals.css';

export default function Home() {
  const rooms = [
    { title: 'غرفة الجمال والموضة', host: 'سارة', viewers: 1248, live: true },
    { title: 'تحدي الألعاب', host: 'نور', viewers: 892, live: true },
    { title: 'جلسة موسيقى حية', host: 'زياد', viewers: 645, live: true },
    { title: 'مناقشات عامة', host: 'فارس', viewers: 319, live: true },
  ];
  return (
    <main>
      <nav><a className="brand" href="/"><b>AD</b><span>TikOverlay</span></a><div className="navlinks"><a href="/live-room">الغرف المباشرة</a><a href="/login">تسجيل الدخول</a><a className="join" href="/register">إنشاء حساب</a></div></nav>
      <section className="hero"><div><span className="eyebrow">البث المباشر قريب منك</span><h1>انضم إلى الغرف، شارك اللحظة، <em>واجعلها لا تُنسى.</em></h1><p>اكتشف مجتمعًا نابضًا بالحياة، شوّق جمهورك، وتواصل مباشرة.</p><div className="actions"><a className="primary" href="/live-room">استكشف الغرف ←</a><a className="secondary" href="/register">ابدأ البث</a></div></div><div className="visual"><div className="orb"></div><div className="card"><div className="live">● مباشر</div><div className="avatar">AD</div><strong>استوديو AD</strong><small>1,248 مشاهدًا</small></div></div></section>
      <section className="rooms"><div className="sectionTitle"><div><span>الاكتشاف</span><h2>غرف مباشرة الآن</h2></div><a href="/live-room">عرض الكل</a></div><div className="grid">{rooms.map((room, i) => <article key={i}><div className="cover"><span>● مباشر</span><b>{room.viewers.toLocaleString('ar')}</b></div><h3>{room.title}</h3><p>{room.host} <i>AD</i></p></article>)}</div></section>
    </main>
  );
}
