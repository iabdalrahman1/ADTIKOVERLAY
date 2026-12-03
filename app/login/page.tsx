import Link from 'next/link';
import './auth.css';
export default function Login(){return <main className="auth"><Link className="brand" href="/"><b>AD</b><span>TikOverlay</span></Link><form><h1>مرحبًا بعودتك</h1><label>البريد الإلكتروني<input type="email" placeholder="name@example.com"/></label><label>كلمة المرور<input type="password" placeholder="••••••••"/></label><button type="button">تسجيل الدخول</button><p>ليس لديك حساب؟ <Link href="/register">إنشاء حساب</Link></p></form></main>}
