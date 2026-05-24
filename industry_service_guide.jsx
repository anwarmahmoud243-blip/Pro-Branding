import { useState } from "react";

const industries = [
  {
    icon: "🍔",
    name: "المطاعم والكافيهات",
    nameEn: "Restaurants & Cafés",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Photo/Video", "Influencer", "Content", "Reels", "Email"],
    noServices: ["Website", "E-commerce"],
    why: "مجال بصري — الناس بتشوف أكل حلو على Instagram وتروح. محتاجين تصوير احترافي للأطباق، reels الأكل وهو بيتعمل، influencers يجربوا ويعملوا review. Paid Ads للـ delivery والعروض. SEO عشان \"أحسن مطعم قريب مني\". Email للعروض والـ loyalty.",
    whyNot: "مش محتاجين website معقد أو e-commerce — غالباً بيعتمدوا على تطبيقات التوصيل.",
    priority: "High",
    avgDeal: "$$"
  },
  {
    icon: "🏥",
    name: "العيادات والمراكز الطبية",
    nameEn: "Clinics & Medical Centers",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Content", "Reels", "Email"],
    noServices: ["Influencer", "E-commerce"],
    why: "الناس بتدور على دكاترة على Google فالـ SEO أهم حاجة. Google Ads بتجيب مرضى فوراً. Branding مهم للثقة. Content تعليمي (نصائح طبية) بيبني مصداقية. Website لازم يبقى professional فيه حجز مواعيد. تصوير العيادة والفريق. Email لتذكير المرضى.",
    whyNot: "Influencers مش مناسبة للمجال الطبي (مصداقية). مش محتاجين e-commerce.",
    priority: "High",
    avgDeal: "$$$"
  },
  {
    icon: "💅",
    name: "صالونات التجميل",
    nameEn: "Beauty Salons & Clinics",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Photo/Video", "Influencer", "Content", "Reels"],
    noServices: ["Website", "E-commerce", "Email"],
    why: "مجال بصري 100% — Instagram و TikTok هما كل حاجة. Before & After أقوى content. Reels للمكياج والشعر. Influencers بنات يجربوا. Paid Ads للعروض والحجز. Branding أنيق. SEO للبحث المحلي.",
    whyNot: "مش محتاجين website كبير أو e-commerce أو email — الحجز غالباً بيبقى WhatsApp أو تليفون.",
    priority: "High",
    avgDeal: "$$"
  },
  {
    icon: "🏢",
    name: "العقارات",
    nameEn: "Real Estate",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Content", "Reels", "Email"],
    noServices: ["Influencer", "E-commerce"],
    why: "High-ticket مجال — كل deal بفلوس كتير. SEO مهم جداً (\"شقق للبيع في التجمع\"). Google Ads بتجيب leads مباشرة. Website لازم يكون فيه listings وصور. تصوير وفيديو tours للعقارات. Email لمتابعة الـ leads لأن قرار الشراء بياخد وقت. Content عن السوق والأسعار.",
    whyNot: "Influencers مش فعالة في العقارات. مفيش e-commerce — البيع بيتم offline.",
    priority: "High",
    avgDeal: "$$$$"
  },
  {
    icon: "🛒",
    name: "براندات الـ E-commerce",
    nameEn: "E-commerce Brands",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Influencer", "Content", "Reels", "E-commerce", "Email"],
    noServices: [],
    why: "دول محتاجين كل حاجة حرفياً! E-commerce setup أو تحسين الموجود. Paid Ads هي مصدر الـ revenue (Google Shopping + Meta). SEO للمنتجات. تصوير منتجات. Influencers يعملوا unboxing. Email automation (عربية متروكة، عروض). Social media + Reels + Content مستمر.",
    whyNot: "",
    priority: "High",
    avgDeal: "$$$"
  },
  {
    icon: "🚀",
    name: "الشركات الصغيرة والـ Startups",
    nameEn: "SMEs & Startups",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Content", "Email"],
    noServices: ["Photo/Video", "Influencer", "Reels", "E-commerce"],
    why: "بيبنوا من الصفر — محتاجين branding كامل (لوجو، هوية). Website كأول خطوة. SEO عشان الناس تلاقيهم. Social media للـ awareness. Paid Ads لأول عملاء بسرعة. Content عشان يبينوا إنهم experts. Email للـ leads.",
    whyNot: "في البداية مش محتاجين تصوير أو influencers أو reels أو e-commerce — دول بييجوا بعد ما البيزنس يكبر.",
    priority: "High",
    avgDeal: "$$$"
  },
  {
    icon: "👗",
    name: "براندات الأزياء",
    nameEn: "Fashion Brands",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Influencer", "Content", "Reels", "E-commerce"],
    noServices: ["Email"],
    why: "محتاجين كل حاجة تقريباً. E-commerce أساسي. تصوير منتجات. Social media + Reels (lookbooks, styling tips). Influencers يلبسوا ويعملوا try-on. Paid Ads للـ collections الجديدة. SEO للـ online store. Branding قوي للتميز.",
    whyNot: "Email marketing مش أولوية في الأول — ممكن يتضاف لاحقاً.",
    priority: "High",
    avgDeal: "$$$"
  },
  {
    icon: "💎",
    name: "براندات المجوهرات",
    nameEn: "Jewelry Brands",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Influencer", "Content", "Reels", "E-commerce"],
    noServices: ["Email"],
    why: "مجال luxury — الـ Branding لازم يبقى elegant. تصوير احترافي جداً (lighting, closeups). Influencers بنات يلبسوا القطع. Paid Ads تستهدف high-income. SEO + E-commerce للبيع online. Social media بـ aesthetic عالي. Reels بتوري القطع.",
    whyNot: "Email مش أولوية — المجال بيعتمد أكتر على الـ visual والـ impulse buying.",
    priority: "Medium",
    avgDeal: "$$$"
  },
  {
    icon: "💪",
    name: "الجيمات ومراكز اللياقة",
    nameEn: "Gyms & Fitness Centers",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Photo/Video", "Influencer", "Content", "Reels", "Email"],
    noServices: ["Website", "E-commerce"],
    why: "Lifestyle branding — الناس بتحب تشوف transformations وتمارين. Social media + Reels motivation. Influencers fitness. Paid Ads وقت العروض (رمضان، السنة الجديدة). SEO للبحث المحلي. Branding premium. Email للـ retention وتجديد الاشتراكات.",
    whyNot: "مش محتاجين website معقد أو e-commerce — الاشتراك بيبقى في المكان.",
    priority: "Medium",
    avgDeal: "$$"
  },
  {
    icon: "🎓",
    name: "المراكز التعليمية والكورسات",
    nameEn: "Educational Centers",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Content", "Reels", "Email"],
    noServices: ["Photo/Video", "Influencer", "E-commerce"],
    why: "الهدف lead generation — تسجيلات. Paid Ads أهم حاجة (Google + Meta). SEO لما الناس تدور \"كورس إنجليزي\". Website فيه catalog الكورسات. Social media لنجاحات الطلاب. Content تعليمي مجاني. Reels clips من المحاضرات. Email لمتابعة اللي سأل ومسجلش.",
    whyNot: "مش محتاجين تصوير احترافي كتير أو influencers أو e-commerce.",
    priority: "Medium",
    avgDeal: "$$"
  },
  {
    icon: "🚗",
    name: "خدمات السيارات",
    nameEn: "Automotive & Car Care",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Content", "Reels"],
    noServices: ["Influencer", "E-commerce", "Email"],
    why: "بيزنس محلي — Local SEO أهم حاجة (\"مغسلة سيارات قريبة\"). Google Ads بتجيب عملاء مباشرة. تصوير قبل وبعد (detailing). Social media لعرض الشغل. Branding عشان يبان professional. Content نصائح صيانة. Website بسيط.",
    whyNot: "مش محتاجين influencers أو e-commerce أو email — خدمة محلية مباشرة.",
    priority: "Medium",
    avgDeal: "$$"
  },
  {
    icon: "✈️",
    name: "شركات السياحة والسفر",
    nameEn: "Travel Agencies",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Influencer", "Content", "Reels", "Email"],
    noServices: ["E-commerce"],
    why: "مجال inspiration — الناس بتحب تشوف أماكن حلوة وتحلم. تصوير وفيديو stunning. Reels سفر. Influencers travel content. Paid Ads للعروض الموسمية. SEO (\"رحلات تركيا\"). Website للباقات. Email للعروض والـ deals. Social media مستمر.",
    whyNot: "E-commerce مش مناسب — الحجز بيبقى customized مش منتج ثابت.",
    priority: "Medium",
    avgDeal: "$$"
  },
  {
    icon: "🧁",
    name: "المخابز والحلويات",
    nameEn: "Bakeries & Desserts",
    services: ["Social Media", "Branding", "Paid Ads", "Photo/Video", "Influencer", "Content", "Reels"],
    noServices: ["SEO", "Website", "E-commerce", "Email"],
    why: "مجال بصري زي المطاعم. تصوير الحلويات أهم حاجة. Reels عملية التحضير (oddly satisfying). Influencers يجربوا. Social media قوي. Paid Ads للمناسبات (أعياد ميلاد، رمضان). Branding أنيق.",
    whyNot: "مش محتاجين SEO أو website كبير أو e-commerce أو email — غالباً بيبيعوا عن طريق WhatsApp والـ social.",
    priority: "Medium",
    avgDeal: "$"
  },
  {
    icon: "🛋️",
    name: "الأثاث والديكور",
    nameEn: "Furniture & Home Décor",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Content", "Reels", "E-commerce"],
    noServices: ["Influencer", "Email"],
    why: "Visual + E-commerce — تصوير منتجات في settings حلوة. Social media inspiration (room setups). SEO (\"كنبة مودرن\"). Paid Ads. Website أو e-commerce للبيع online. Content عن trends الديكور. Reels room makeovers.",
    whyNot: "Influencers مش فعالة أوي في الأثاث. Email مش أولوية.",
    priority: "Medium",
    avgDeal: "$$"
  },
  {
    icon: "👕",
    name: "محلات الملابس المحلية",
    nameEn: "Local Clothing Stores",
    services: ["Social Media", "Branding", "Paid Ads", "Website", "Photo/Video", "Influencer", "Content", "Reels", "E-commerce"],
    noServices: ["SEO", "Email"],
    why: "Fashion-forward — Instagram/TikTok أساسي. تصوير المنتجات. Influencers يلبسوا ويعملوا try-on. E-commerce للبيع online. Paid Ads للـ seasonal drops. Branding للتميز. Reels styling tips. Website بسيط.",
    whyNot: "SEO مش أولوية — غالباً بيعتمدوا على social. Email مش مهم في البداية.",
    priority: "Low",
    avgDeal: "$"
  },
  {
    icon: "📱",
    name: "محلات الإلكترونيات والموبايلات",
    nameEn: "Electronics & Mobile",
    services: ["Social Media", "Paid Ads", "SEO", "Website", "Content", "Reels", "E-commerce"],
    noServices: ["Branding", "Photo/Video", "Influencer", "Email"],
    why: "Price-competitive — الناس بتقارن أسعار. Paid Ads للعروض. SEO (\"أرخص iPhone 16\"). E-commerce أساسي. Social media للعروض اليومية. Reels unboxing وreviews. Content مقارنات منتجات. Website بالأسعار.",
    whyNot: "مش محتاجين branding قوي (بيبيعوا منتجات غيرهم). ولا تصوير احترافي (صور المنتجات موجودة). Influencers مكلفة مقارنة بالمنافسة السعرية.",
    priority: "Low",
    avgDeal: "$"
  },
  {
    icon: "💊",
    name: "الصيدليات وبراندات الصحة",
    nameEn: "Pharmacies & Healthcare",
    services: ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Content", "Email"],
    noServices: ["Photo/Video", "Influencer", "Reels", "E-commerce"],
    why: "Trust & compliance — الـ Branding لازم يبان professional. SEO للبحث الصحي (\"علاج الصداع\"). Paid Ads. Content تعليمي صحي. Website بالمنتجات والفروع. Email لعروض الأدوية والفيتامينات. Social media نصائح صحية.",
    whyNot: "مش محتاجين تصوير أو influencers أو reels أو e-commerce — المجال الطبي محتاج حذر في الـ marketing.",
    priority: "Low",
    avgDeal: "$"
  }
];

const allServices = ["Social Media", "Branding", "Paid Ads", "SEO", "Website", "Photo/Video", "Influencer", "Content", "Reels", "E-commerce", "Email"];

const serviceColors = {
  "Social Media": "#3B82F6",
  "Branding": "#8B5CF6",
  "Paid Ads": "#EF4444",
  "SEO": "#10B981",
  "Website": "#0891B2",
  "Photo/Video": "#F59E0B",
  "Influencer": "#EC4899",
  "Content": "#6366F1",
  "Reels": "#F43F5E",
  "E-commerce": "#14B8A6",
  "Email": "#64748B"
};

const priorityStyles = {
  High: { bg: "#FEE2E2", color: "#DC2626", label: "🔴 عالي" },
  Medium: { bg: "#FEF3C7", color: "#D97706", label: "🟡 متوسط" },
  Low: { bg: "#F1F5F9", color: "#64748B", label: "⚪ منخفض" }
};

export default function App() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? industries : industries.filter(i => i.priority === filter);

  return (
    <div style={{ fontFamily: "'Noto Sans Arabic', 'Segoe UI', sans-serif", direction: "rtl", background: "#F8FAFC", minHeight: "100vh", padding: "24px 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1B2A4A", margin: 0, lineHeight: 1.4 }}>
            كل مجال — ايه الخدمات اللي تناسبه وليه؟
          </h1>
          <p style={{ color: "#64748B", fontSize: 14, marginTop: 6 }}>
            Pro Branding — دليل المبيعات حسب الصناعة
          </p>
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
          {[
            { key: "all", label: "الكل" },
            { key: "High", label: "🔴 أولوية عالية" },
            { key: "Medium", label: "🟡 متوسط" },
            { key: "Low", label: "⚪ منخفض" }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: "8px 18px",
                borderRadius: 20,
                border: filter === f.key ? "2px solid #1B2A4A" : "1px solid #D0D5DD",
                background: filter === f.key ? "#1B2A4A" : "#fff",
                color: filter === f.key ? "#fff" : "#475569",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit"
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((ind, idx) => {
            const isOpen = selected === idx;
            const ps = priorityStyles[ind.priority];
            return (
              <div
                key={ind.nameEn}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  border: isOpen ? "2px solid #2D8E4E" : "1px solid #E2E8F0",
                  overflow: "hidden",
                  boxShadow: isOpen ? "0 4px 20px rgba(45,142,78,0.12)" : "0 1px 3px rgba(0,0,0,0.04)",
                  transition: "all 0.2s"
                }}
              >
                {/* Header row */}
                <div
                  onClick={() => setSelected(isOpen ? null : idx)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "14px 18px",
                    cursor: "pointer",
                    gap: 12,
                    flexWrap: "wrap"
                  }}
                >
                  <span style={{ fontSize: 28, flexShrink: 0 }}>{ind.icon}</span>
                  <div style={{ flex: 1, minWidth: 150 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: "#1B2A4A" }}>{ind.name}</div>
                    <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{ind.nameEn}</div>
                  </div>
                  <span style={{
                    padding: "4px 12px",
                    borderRadius: 12,
                    background: ps.bg,
                    color: ps.color,
                    fontSize: 11,
                    fontWeight: 700,
                    flexShrink: 0
                  }}>
                    {ps.label}
                  </span>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", flex: "0 0 auto", maxWidth: 300 }}>
                    {ind.services.map(s => (
                      <span key={s} style={{
                        padding: "3px 8px",
                        borderRadius: 6,
                        background: serviceColors[s] + "18",
                        color: serviceColors[s],
                        fontSize: 10,
                        fontWeight: 600,
                        whiteSpace: "nowrap"
                      }}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontSize: 18, color: "#94A3B8", transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0 }}>▼</span>
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div style={{ padding: "0 18px 18px", borderTop: "1px solid #F1F5F9" }}>
                    {/* Why these services */}
                    <div style={{ marginTop: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                        <span style={{ background: "#2D8E4E", color: "#fff", padding: "3px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>✓ ليه الخدمات دي؟</span>
                      </div>
                      <p style={{ fontSize: 14, color: "#334155", lineHeight: 1.8, margin: 0, paddingRight: 4 }}>
                        {ind.why}
                      </p>
                    </div>

                    {/* Services grid */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
                      {allServices.map(s => {
                        const has = ind.services.includes(s);
                        return (
                          <span key={s} style={{
                            padding: "5px 12px",
                            borderRadius: 8,
                            background: has ? serviceColors[s] + "20" : "#F8FAFC",
                            color: has ? serviceColors[s] : "#CBD5E1",
                            fontSize: 12,
                            fontWeight: has ? 700 : 400,
                            border: has ? `1.5px solid ${serviceColors[s]}40` : "1px solid #E2E8F0",
                            textDecoration: has ? "none" : "line-through"
                          }}>
                            {has ? "✓" : "✗"} {s}
                          </span>
                        );
                      })}
                    </div>

                    {/* Why NOT */}
                    {ind.whyNot && (
                      <div style={{ marginTop: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                          <span style={{ background: "#64748B", color: "#fff", padding: "3px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700 }}>✗ ليه مش محتاج الباقي؟</span>
                        </div>
                        <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7, margin: 0, paddingRight: 4 }}>
                          {ind.whyNot}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ marginTop: 28, padding: "16px 20px", background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0" }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#1B2A4A", marginBottom: 10 }}>دليل الألوان — الخدمات</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {allServices.map(s => (
              <span key={s} style={{
                padding: "4px 12px",
                borderRadius: 8,
                background: serviceColors[s] + "15",
                color: serviceColors[s],
                fontSize: 12,
                fontWeight: 600,
                border: `1px solid ${serviceColors[s]}30`
              }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
