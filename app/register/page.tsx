import Link from 'next/link';
import '../login/auth.css';
export default function Register(){return <main className="auth"><Link className="brand" href="/"><b>AD</b><span>TikOverlay</span></Link><form><h1>إنشاء حساب جديد</h1><label>اسم المستخدم<input placeholder="اسمك"/></label><label>البريد الإلكتروني<input type="email" placeholder="name@example.com"/></label><label>كلمة المرور<input type="password" placeholder="••••••••"/></label><button type="button">إنشاء الحساب</button><p>لديك حساب؟ <Link href="/login">تسجيل الدخول</Link></p></form></main>}
