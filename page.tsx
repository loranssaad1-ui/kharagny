"use client";
import { useState } from "react";
import { MapPin, Sparkles, Heart, Menu, ArrowLeft, Users, Wallet, Compass, Coffee, Utensils, Ticket, Waves } from "lucide-react";

const places = [
 {name:"ممشى أهل مصر",area:"كورنيش النيل · القاهرة",category:"تمشية وتجربة",price:"السعر يحتاج تأكيد",tag:"خروجة على النيل",image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85"},
 {name:"برج القاهرة",area:"الزمالك · القاهرة",category:"معالم وتجارب",price:"سعر التذكرة يحتاج تأكيد",tag:"إطلالة مميزة",image:"https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=900&q=85"},
 {name:"قلعة قايتباي",area:"الأنفوشي · الإسكندرية",category:"أماكن سياحية",price:"سعر التذكرة يحتاج تأكيد",tag:"بحر وتاريخ",image:"https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=900&q=85"}
];
const moods=["رومانسي","مغامرة وحركة","ضحك وأصحاب","هادي ورايق","عائلي"];

export default function Home(){
 const [city,setCity]=useState("القاهرة"),[people,setPeople]=useState("2"),[budget,setBudget]=useState("500"),[mood,setMood]=useState("ضحك وأصحاب"),[plan,setPlan]=useState(false),[saved,setSaved]=useState<number[]>([]);
 return <main>
  <header className="topbar">
   <a className="brand" href="#"><span className="brand-mark">خ</span><span>خرجني<small>KHARAGNY</small></span></a>
   <nav><a href="#discover">اكتشف الأماكن</a><a href="#how">إزاي بيشتغل؟</a><a href="#cities">المدن</a></nav>
   <div className="top-actions"><button className="lang">EN</button><button className="login">تسجيل الدخول</button><button className="menu"><Menu/></button></div>
  </header>
  <section className="hero"><div className="hero-shade"/><div className="hero-content">
   <div className="eyebrow"><Sparkles size={15}/> خروجات على مزاجك… وبميزانيتك</div>
   <h1>مش عارف تخرج فين؟<br/><em>إحنا نختار معاك.</em></h1>
   <p>اكتشف أماكن جديدة، خطط يومك، واعرف هتصرف كام قبل ما تتحرك.</p>
   <a className="hero-link" href="#planner">ابدأ خطط خروجة <ArrowLeft size={17}/></a>
   <div className="hero-note"><MapPin size={15}/> القاهرة · الجيزة · الإسكندرية</div>
  </div><div className="hero-stamp"><span>يومك</span><b>على<br/>مزاجك</b><small>EGYPT, YOUR WAY</small></div></section>
  <section className="planner-wrap" id="planner">
   <div className="planner-heading"><div><span className="section-kicker">خططها في ثواني</span><h2>يلا نخرج فين؟</h2></div><span className="planner-icon"><Compass/></span></div>
   <div className="planner-grid">
    <label><span><MapPin/> المدينة</span><select value={city} onChange={e=>setCity(e.target.value)}><option>القاهرة</option><option>الجيزة</option><option>الإسكندرية</option></select></label>
    <label><span><Users/> عدد الأشخاص</span><select value={people} onChange={e=>setPeople(e.target.value)}><option value="1">شخص واحد</option><option value="2">شخصان</option><option value="3">3 أشخاص</option><option value="4">4 أشخاص</option><option value="5">5 أشخاص</option><option value="6">6 أشخاص أو أكثر</option></select></label>
    <label><span><Wallet/> الميزانية الإجمالية</span><div className="money-input"><input value={budget} inputMode="numeric" onChange={e=>setBudget(e.target.value)} aria-label="الميزانية بالجنيه المصري"/><b>ج.م</b></div></label>
    <label><span><Sparkles/> مود الخروجة</span><select value={mood} onChange={e=>setMood(e.target.value)}>{moods.map(m=><option key={m}>{m}</option>)}</select></label>
   </div>
   <button className="plan-button" onClick={()=>setPlan(true)}>وريني خروجاتي <ArrowLeft size={19}/></button>
   <p className="privacy-note">الميزانية للمجموعة كلها · تقدر تعدّل اختياراتك في أي وقت</p>
   {plan&&<div className="plan-result"><div className="result-top"><span className="result-badge"><Sparkles size={14}/> معاينة تفاعلية</span><span>{city} · {people} أشخاص</span></div><h3>خروجة {mood} على ميزانية {Number(budget||0).toLocaleString("ar-EG")} جنيه</h3><p>دي معاينة لتجربة التخطيط. هنربط الاقتراحات بالأماكن والأسعار الموثقة قبل الإطلاق.</p></div>}
  </section>
  <section className="section" id="discover">
   <div className="section-head"><div><span className="section-kicker">اختار تجربتك</span><h2>كل خروجة وليها حكاية</h2><p>من قعدة هادية على النيل لمغامرة مليانة حركة.</p></div><a href="#planner">اكتشف الكل <ArrowLeft size={16}/></a></div>
   <div className="category-row"><a href="#places"><span><Utensils/></span>مطاعم وأكل</a><a href="#places"><span><Coffee/></span>كافيهات</a><a href="#places"><span><Ticket/></span>أنشطة وترفيه</a><a href="#places"><span><Waves/></span>أماكن مفتوحة</a><a href="#places"><span><Compass/></span>أماكن سياحية</a></div>
   <div className="section-head places-title" id="places"><div><span className="section-kicker">ترشيحات خرجني</span><h2>أماكن تستاهل التجربة</h2></div><span className="muted">بيانات تجريبية تحتاج مراجعة قبل النشر</span></div>
   <div className="places-grid">{places.map((p,i)=><article className="place-card" key={p.name}><div className="place-photo" style={{backgroundImage:`url(${p.image})`}}><span className="place-tag">{p.tag}</span><button aria-label="حفظ في المفضلة" className={`heart ${saved.includes(i)?"active":""}`} onClick={()=>setSaved(s=>s.includes(i)?s.filter(x=>x!==i):[...s,i])}><Heart fill={saved.includes(i)?"currentColor":"none"}/></button></div><div className="place-info"><span className="place-category">{p.category}</span><h3>{p.name}</h3><p><MapPin size={14}/>{p.area}</p><div className="place-bottom"><b>{p.price}</b><button onClick={()=>setSaved(s=>s.includes(i)?s.filter(x=>x!==i):[...s,i])}>{saved.includes(i)?"تم الحفظ":"احفظ المكان"} <Heart size={14}/></button></div></div></article>)}</div>
  </section>
  <section className="city-band" id="cities"><div><span className="section-kicker">ابدأ من مدينتك</span><h2>مصر مليانة أماكن<br/>مستنياك تكتشفها.</h2><p>نبدأ بالقاهرة والجيزة والإسكندرية، ونتوسع لكل حتة حلوة في مصر.</p></div><div className="city-chips"><span>القاهرة</span><span>الجيزة</span><span>الإسكندرية</span><small>وقريباً: الأقصر · أسوان · البحر الأحمر</small></div></section>
  <footer id="how"><a className="brand footer-brand" href="#"><span className="brand-mark">خ</span><span>خرجني<small>KHARAGNY</small></span></a><p>اكتشف. خطط. اخرج.</p><small>© 2026 KHARAGNY — نسخة تجريبية قيد التطوير</small></footer>
 </main>;
}
