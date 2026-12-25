import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { LockKeyhole, Heart, Sparkles, Star, Gift, ArrowDown, UnlockKeyhole } from "lucide-react";
import "./style.css";

const TARGET = new Date("2027-01-01T00:00:00+02:00").getTime();

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Math.max(0, TARGET - now);
  const units = [
    ["يوم", Math.floor(left / 86400000)],
    ["ساعة", Math.floor((left % 86400000) / 3600000)],
    ["دقيقة", Math.floor((left % 3600000) / 60000)],
    ["ثانية", Math.floor((left % 60000) / 1000)]
  ];
  return <div className="countdown-wrap">
    <p className="eyebrow">باقي على بداية سنة جديدة مع بعض</p>
    {left > 0 ? <div className="countdown" aria-live="off">
      {units.map(([label, value]) => <div className="time-card" key={label}>
        <strong>{String(value).padStart(2, "0")}</strong><span>{label}</span>
      </div>)}
    </div> : <div className="new-year"><Sparkles size={22}/> كل سنة وإحنا مع بعض… سنة سعيدة يا قمري <Sparkles size={22}/></div>}
    <small>العد التنازلي مضبوط على توقيت القاهرة، وهيفضل شغال لحد لحظة رأس السنة.</small>
  </div>;
}

function App() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [hearts, setHearts] = useState([]);

  const unlock = (e) => {
    e.preventDefault();
    if (password === "1591") {
      setUnlocked(true);
      setError("");
      setHearts(Array.from({length: 18}, (_, i) => ({id:i, left: Math.random()*100, delay:Math.random()*2})));
    } else {
      setError("الباسورد مش صحيح، جربي تاني يا قمري ❤️");
    }
  };

  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><span className="brand"><Heart size={17} fill="currentColor"/> حكايتنا</span><span className="year">2027 ✦</span></header>

    <section className="hero">
      <div className="hero-copy">
        <div className="tag"><Sparkles size={14}/> مفاجأة صغيرة ليكي</div>
        <h1>إلى <em>ملكة حياتي</em></h1>
        <p className="intro">سنة جديدة بتبدأ… وأجمل حاجة فيها إنك لسه أجمل حكاية في أيامي.</p>
        <div className="hero-line"><span/> كل سنة وإنتي معايا <Heart size={15} fill="currentColor"/></div>
        <a className="scroll-link" href="#count"><ArrowDown size={16}/> انزلي شوفي المفاجأة</a>
      </div>
      <div className="portrait-frame">
        <div className="photo-glow"/>
        <img src="/images/her-photo.jpg" alt="صورتك الجميلة" className="portrait"/>
        <div className="photo-label"><Heart size={15} fill="currentColor"/> أجمل واحدة في عيني</div>
        <span className="sparkle s1">✦</span><span className="sparkle s2">✧</span>
      </div>
    </section>

    <section id="count" className="count-section">
      <div className="section-kicker">A NEW CHAPTER · 2027</div>
      <h2>نستقبل سنة <em>جديدة سوا</em></h2>
      <Countdown/>
    </section>

    <section className="memory-section">
      <div className="section-kicker">OUR LITTLE UNIVERSE</div>
      <h2>ذكرياتنا <em>الحلوة</em></h2>
      <p className="section-sub">صورة واحدة… ووراها حكايات كتير غالية على قلبي.</p>
      <div className="memory-card">
        <img src="/images/our-memory.jpg" alt="ذكرى جميلة لينا سوا"/>
        <div className="memory-caption"><span>♡</span><div><b>أنا وإنتي</b><small>ومن هنا تبدأ كل الحكايات الحلوة</small></div></div>
      </div>
    </section>

    <section className="letter-section">
      <div className="letter-heading">
        <div className="section-kicker">A LETTER FROM MY HEART</div>
        <h2>في كلام <em>مستخبي ليكي</em></h2>
        <p className="section-sub">رسالة صغيرة… بس طالعة من قلبي بكل حب.</p>
      </div>
      {!unlocked ? <form className="lock-card" onSubmit={unlock}>
        <div className="lock-icon"><LockKeyhole size={25}/></div>
        <h3>الرسالة دي ليكي إنتي وبس</h3>
        <p>اكتبي الباسورد عشان تفتحي مفاجأتك ❤️</p>
        <label className="sr-only" htmlFor="pass">الباسورد</label>
        <input id="pass" value={password} onChange={e=>setPassword(e.target.value)} inputMode="numeric" type="password" maxLength="8" placeholder="اكتبي الباسورد هنا" />
        <button type="submit"><LockKeyhole size={17}/> افتحي رسالتك</button>
        {error && <div className="error" role="alert">{error}</div>}
        <small>تلميح: أربع أرقام مميزين بينا ✨</small>
      </form> : <article className="letter-card">
        <div className="letter-top"><UnlockKeyhole size={18}/> رسالتك اتفتحت <Heart size={17} fill="currentColor"/></div>
        <div className="letter-body">
          <p className="dear">يا ملكة حياتي…</p>
          <p>كل سنه واحنا مع بعض وكل السنين حلوه بيكي، وعلطول مع بعض وانتي قمر.</p>
          <p>ومهما الكلام كان حلو مش هيوصف قد ايه انا بحبك وليكي غلاوه ف قلبي كبيره، وبحب ضحكتك وكل حاجه فيكي مسكره.</p>
          <p>وربنا يخليكي ليا العمر كله وميحرمنيش منك ابدا يسكره حياتي. وحصل بينا خلافات كتير بس احنا احسن من كل ده ومع بعض نعدي كل حاجه يقمري.</p>
          <p>وربنا يخليكي ليا ويمحرمنيش من وجودك دايما، والعمر كله سوا سوا.</p>
          <p>وبحبك من كل قلبي وبحب اشوفك مبسوطه وفرحانه دايما 💝</p>
          <div className="signature">بحبك قد كل السنين الجاية <Heart size={17} fill="currentColor"/></div>
        </div>
        <div className="letter-bottom">إلى الأبد… حكايتنا مكملة ♡</div>
        {hearts.map(h=><span key={h.id} className="float-heart" style={{left:`${h.left}%`,animationDelay:`${h.delay}s`}}>♥</span>)}
      </article>}
    </section>

    <footer><div className="footer-heart"><Heart fill="currentColor" size={20}/></div><p>كل سنة وإنتي أجمل صدفة وأحلى اختيار</p><small>صُنعت بكل الحب · 2027</small></footer>
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);
