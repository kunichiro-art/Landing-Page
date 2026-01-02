
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, CreativeCoreScene } from './components/QuantumScene';
import { PixelMatrixDiagram, CreativePipelineDiagram, CreativeStatsDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, Camera, Layers, Film, PenTool, TrendingUp, Sparkles, ExternalLink } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DisciplineCard = ({ title, icon: Icon, delay, description }: { title: string, icon: any, delay: string, description: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-nobel-onyx rounded-2xl border border-white/5 shadow-2xl hover:shadow-nobel-gold/10 transition-all duration-500 w-full max-w-xs hover:border-nobel-gold/30" style={{ animationDelay: delay }}>
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/5 mb-6 flex items-center justify-center text-nobel-gold border border-white/10 group-hover:scale-110 group-hover:bg-nobel-gold/10 transition-all duration-500">
        <Icon size={32} strokeWidth={1} />
      </div>
      <h3 className="font-serif text-2xl md:text-3xl text-white text-center mb-3">{title}</h3>
      <div className="w-8 h-0.5 bg-nobel-gold mb-4 opacity-40 group-hover:w-16 transition-all duration-500"></div>
      <p className="text-sm text-stone-400 text-center leading-relaxed font-light">{description}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroBgY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroTextY = useTransform(scrollY, [0, 400], [0, 100]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const startPosition = window.scrollY;
      const targetPosition = startPosition + elementPosition - headerOffset;
      const distance = targetPosition - startPosition;
      const duration = 1500; 
      let start: number | null = null;

      const easeInOutExpo = (x: number): number => {
        return x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
      };

      const animation = (currentTime: number) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = easeInOutExpo(progress);
        window.scrollTo(0, startPosition + (distance * ease));
        if (timeElapsed < duration) requestAnimationFrame(animation);
      };
      requestAnimationFrame(animation);
    }
  };

  const scrollToTop = () => {
    const startPosition = window.scrollY;
    const distance = -startPosition;
    const duration = 1500;
    let start: number | null = null;
    const easeInOutExpo = (x: number): number => x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutExpo(progress);
      window.scrollTo(0, startPosition + (distance * ease));
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };
    requestAnimationFrame(animation);
  };

  // Variants for scroll-triggered reveal
  const containerReveal = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemReveal = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const lineReveal = {
    hidden: { width: 0 },
    visible: { width: "6rem", transition: { duration: 1.2, ease: "circOut" } }
  };

  return (
    <div className="min-h-screen bg-nobel-dark text-stone-300 selection:bg-nobel-gold selection:text-black font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-nobel-dark/95 backdrop-blur-xl shadow-2xl py-4' : 'bg-transparent py-6 md:py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 md:gap-4 cursor-pointer group" onClick={scrollToTop}>
            <div className="relative">
              <div className="absolute inset-0 bg-nobel-gold blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="10" width="80" height="80" rx="4" stroke="currentColor" strokeWidth="2" className="text-nobel-gold" />
                <path d="M30 30L70 70M70 30L30 70" stroke="currentColor" strokeWidth="2" className="text-white" />
              </svg>
            </div>
            <span className={`font-serif font-bold text-xl md:text-2xl tracking-[0.2em] transition-all duration-500 text-white`}>
              KUNICHIRO <span className="hidden sm:inline font-light text-nobel-gold ml-1">2025</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-nobel-gold transition-colors">Tầm Nhìn</a>
            <a href="#expertise" onClick={scrollToSection('expertise')} className="hover:text-nobel-gold transition-colors">Kỹ Nghệ</a>
            <a href="#stats" onClick={scrollToSection('stats')} className="hover:text-nobel-gold transition-colors">Hiệu Suất</a>
            <a href="#services" onClick={scrollToSection('services')} className="hover:text-nobel-gold transition-colors">Kết Nối</a>
            <a 
              href="https://kunichiro.art" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-white text-black hover:bg-nobel-gold transition-all duration-300 rounded-sm flex items-center gap-2 group"
            >
              Tác Phẩm <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-nobel-dark flex flex-col items-center justify-center gap-8 md:gap-10 text-2xl md:text-3xl font-serif animate-fade-in">
            <a href="#about" onClick={scrollToSection('about')} className="text-white hover:text-nobel-gold transition-colors">Tầm Nhìn</a>
            <a href="#expertise" onClick={scrollToSection('expertise')} className="text-white hover:text-nobel-gold transition-colors">Kỹ Nghệ</a>
            <a href="#stats" onClick={scrollToSection('stats')} className="text-white hover:text-nobel-gold transition-colors">Hiệu Suất</a>
            <a href="#services" onClick={scrollToSection('services')} className="text-white hover:text-nobel-gold transition-colors">Kết Nối</a>
            <a href="https://kunichiro.art" className="px-8 py-4 bg-nobel-gold text-black rounded-full font-sans text-sm font-bold uppercase tracking-widest mt-4">Xem Tác Phẩm</a>
            <button onClick={() => setMenuOpen(false)} className="mt-8 text-stone-500 hover:text-white transition-colors" aria-label="Close menu"><X size={32}/></button>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <motion.div style={{ y: heroBgY, opacity: heroOpacity }} className="absolute inset-0 w-full h-full z-0">
            <HeroScene />
        </motion.div>
        
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-nobel-dark" />

        <motion.div style={{ y: heroTextY, opacity: heroOpacity }} className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 border border-white/10 text-nobel-gold text-[9px] md:text-[10px] tracking-[0.4em] uppercase font-bold rounded-full backdrop-blur-md bg-white/5">
            <Sparkles size={12} /> Phù Thủy Thị Giác • Đạo Diễn Hình Ảnh
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-medium leading-[0.85] mb-8 md:mb-10 text-white drop-shadow-2xl">
            KUNICHIRO<br/><span className="italic font-normal text-nobel-gold/80 text-xl sm:text-2xl md:text-4xl lg:text-5xl block mt-6 tracking-tight">Kiến Trúc Sư Của Những Khung Hình</span>
          </h1>
          <p className="max-w-2xl mx-auto text-stone-400 font-light text-base md:text-xl leading-relaxed mb-12 md:mb-16 tracking-wide px-4">
            Sự giao thoa giữa độ chính xác của kỹ thuật số và cảm xúc thuần khiết của nhiếp ảnh. Tôi kiến tạo những thực tại thị giác đọng lại mãi trong tâm trí.
          </p>
          
          <div className="flex justify-center">
             <a href="#about" onClick={scrollToSection('about')} className="group flex flex-col items-center gap-4 text-[9px] font-bold tracking-[0.3em] text-stone-500 hover:text-white transition-all">
                <span>CUỘN ĐỂ KHÁM PHÁ</span>
                <div className="w-px h-12 bg-white/10 relative overflow-hidden">
                    <motion.div 
                        animate={{ y: [0, 48] }} 
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-full h-1/3 bg-nobel-gold"
                    />
                </div>
             </a>
          </div>
        </motion.div>
      </header>

      <main>
        {/* Introduction / About */}
        <section id="about" className="py-20 md:py-32 bg-nobel-dark relative overflow-hidden">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerReveal}
            className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
          >
            <div className="lg:col-span-5">
              <motion.div variants={itemReveal} className="text-xs font-bold tracking-[0.3em] text-nobel-gold uppercase mb-6">TẦM NHÌN CHIẾN LƯỢC</motion.div>
              <motion.h2 variants={itemReveal} className="font-serif text-4xl sm:text-5xl md:text-7xl mb-8 leading-tight text-white italic">Vượt Xa<br/>Phổ Quang Hữu Hình.</motion.h2>
              <motion.div variants={lineReveal} className="h-1 bg-nobel-gold/50 mb-10"></motion.div>
              <motion.p variants={itemReveal} className="text-xl md:text-2xl text-stone-400 leading-relaxed font-light mb-8 italic font-serif">
                "Tôi không chỉ bắt trọn khoảnh khắc; tôi tái cấu trúc chúng thành những trải nghiệm điện ảnh độc bản."
              </motion.p>
            </div>
            
            <div className="lg:col-span-7 text-base md:text-lg text-stone-400 leading-relaxed space-y-6 md:space-y-8 font-light border-l border-white/5 pl-6 md:pl-12">
              <motion.p variants={itemReveal}>
                Hoạt động tại điểm giao thoa giữa công nghệ và nghệ thuật, công việc của tôi với tư cách là **Chuyên gia VFX** và **Nhiếp ảnh gia** được định nghĩa bằng sự theo đuổi không ngừng nghỉ sự hoàn hảo trong từng điểm ảnh. Dù là sự xếp lớp phức tạp của môi trường CGI hay quá trình chỉnh màu tinh tế cho một bức chân dung, mục tiêu cuối cùng luôn là sự đắm chìm hoàn toàn.
              </motion.p>
              <motion.p variants={itemReveal}>
                Nền tảng về **Thiết kế** và **Hậu kỳ Video** cho phép tôi giám sát dự án từ tia sáng ý tưởng đầu tiên cho đến bản kết xuất chất lượng cao cuối cùng. Tôi coi mỗi khung hình như một bức tranh, cân bằng ánh sáng, bóng đổ và chuyển động để kể những câu chuyện mà ngôn từ không thể chạm tới.
              </motion.p>
              
              <div className="flex flex-wrap gap-8 md:gap-10 mt-12 pt-12 border-t border-white/5">
                <motion.div variants={itemReveal}>
                   <div className="text-3xl md:text-4xl font-serif text-white mb-1">10+</div>
                   <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-stone-500">Năm Kinh Nghiệm</div>
                </motion.div>
                <motion.div variants={itemReveal}>
                   <div className="text-3xl md:text-4xl font-serif text-white mb-1">500+</div>
                   <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-stone-500">Tác Phẩm Thị Giác</div>
                </motion.div>
                <motion.div variants={itemReveal}>
                   <div className="text-3xl md:text-4xl font-serif text-white mb-1">∞</div>
                   <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-stone-500">Sáng Tạo Vô Tận</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Expertise: Pixel Matrix */}
        <section id="expertise" className="py-20 md:py-32 bg-nobel-onyx border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div>
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 text-nobel-gold text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8 border border-white/10">
                            <Layers size={14}/> MA TRẬN ĐIỂM ẢNH
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-8 text-white">Kiến Trúc VFX</h2>
                        <p className="text-base md:text-lg text-stone-400 mb-8 leading-relaxed font-light">
                           Trong thế giới VFX cao cấp, sự phức tạp là nền tảng của chủ nghĩa hiện thực. Quy trình làm việc của tôi bao gồm quản lý hàng ngàn điểm dữ liệu—từ vật lý hạt đến các shader ánh sáng—để đảm bảo sự tích hợp liền mạch giữa thực tế và nghệ thuật kỹ thuật số.
                        </p>
                        <p className="text-base md:text-lg text-stone-400 leading-relaxed font-light">
                            Tương tác là chìa khóa. Mọi yếu tố trong môi trường kỹ thuật số của tôi đều phản ứng với ánh sáng và chuyển động một cách chính xác như trong thế giới vật lý.
                        </p>
                    </div>
                    <div className="relative flex justify-center lg:block">
                        <div className="absolute -inset-10 bg-nobel-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
                        <PixelMatrixDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Creative Forge: The Pipeline */}
        <section className="py-20 md:py-32 bg-black text-stone-300 overflow-hidden relative">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                     <div className="order-2 lg:order-1 flex justify-center lg:block">
                        <CreativePipelineDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 text-nobel-gold text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8 border border-white/10">
                            <Film size={14} /> QUY TRÌNH HẬU KỲ
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-8 text-white italic">Từ Ý Tưởng Đến Tuyệt Tác.</h2>
                        <p className="text-base md:text-lg text-stone-400 mb-8 leading-relaxed font-light">
                            Dây chuyền sản xuất hậu kỳ của tôi được tinh lọc để đạt được sự rõ ràng và tác động tối đa. Tôi tiếp nhận những thước phim thô, chưa mài giũa và đưa chúng qua một chu kỳ giải cấu trúc và tăng cường nghiêm ngặt.
                        </p>
                        <ul className="space-y-4 text-stone-400 font-light text-base md:text-lg">
                            <li className="flex items-start gap-4"><span className="text-nobel-gold font-serif text-xl">01.</span> Điêu khắc cốt truyện (Dựng phim)</li>
                            <li className="flex items-start gap-4"><span className="text-nobel-gold font-serif text-xl">02.</span> Thiết lập không khí (Chỉnh màu)</li>
                            <li className="flex items-start gap-4"><span className="text-nobel-gold font-serif text-xl">03.</span> Tăng cường thị giác (VFX)</li>
                        </ul>
                     </div>
                </div>
            </div>
        </section>

        {/* Impact / Stats */}
        <section id="stats" className="py-20 md:py-32 bg-nobel-dark">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12 md:mb-20">
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-8 text-white">Độ Chính Xác Tuyệt Đối</h2>
                    <p className="text-lg md:text-xl text-stone-400 leading-relaxed font-light">
                        Sự am tường kỹ thuật kết hợp với trực giác sáng tạo. Các dự án của tôi được đo lường bằng sự cộng hưởng cảm xúc và sự hoàn mỹ về mặt kỹ thuật.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <CreativeStatsDiagram />
                </div>
            </div>
        </section>

        {/* Core Disciplines */}
        <section id="services" className="py-20 md:py-32 bg-nobel-onyx border-t border-white/5">
             <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                <div className="lg:col-span-5 relative order-2 lg:order-1">
                    <div className="aspect-[4/5] max-w-sm mx-auto lg:max-w-none bg-black rounded-3xl overflow-hidden relative border border-white/10 shadow-2xl">
                        <CreativeCoreScene />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-[9px] md:text-[10px] text-stone-500 font-serif italic tracking-widest text-center uppercase">LÕI KỸ THUẬT SỐ v2.5</div>
                    </div>
                </div>
                <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
                    <div className="text-[10px] font-bold tracking-[0.3em] text-nobel-gold uppercase mb-6">DỊCH VỤ</div>
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-8 text-white">Hệ Sinh Thái Sáng Tạo.</h2>
                    <p className="text-lg md:text-xl text-stone-400 mb-10 leading-relaxed font-light">
                        Tôi cung cấp một cách tiếp cận toàn diện cho truyền thông thị giác. Bằng cách thống nhất nhiếp ảnh, VFX và thiết kế, tôi đảm bảo rằng thương hiệu hoặc dự án của bạn mang một thẩm mỹ cao cấp, nhất quán trên mọi phương tiện.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                        <div className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                            <Camera className="text-nobel-gold mb-4 group-hover:scale-110 transition-transform" size={28}/>
                            <h4 className="font-serif text-xl md:text-2xl text-white mb-2">Nhiếp Ảnh Cao Cấp</h4>
                            <p className="text-sm text-stone-500 font-light">Chân dung nghệ thuật và nhiếp ảnh thương mại cinematic.</p>
                        </div>
                        <div className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                            <Layers className="text-nobel-gold mb-4 group-hover:scale-110 transition-transform" size={28}/>
                            <h4 className="font-serif text-xl md:text-2xl text-white mb-2">VFX Chuyên Sâu</h4>
                            <p className="text-sm text-stone-500 font-light">Compositing, 3D tracking và mô phỏng hạt vật lý.</p>
                        </div>
                    </div>

                    <a 
                      href="https://kunichiro.art" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-10 md:mt-12 inline-flex items-center gap-4 text-white hover:text-nobel-gold transition-colors font-bold tracking-[0.2em] text-[10px] group"
                    >
                        BẮT ĐẦU HỢP TÁC <ArrowDown className="-rotate-90 group-hover:translate-x-2 transition-transform" size={16} />
                    </a>
                </div>
             </div>
        </section>

        {/* Disciplines Grid */}
        <section className="py-20 md:py-32 bg-nobel-dark border-t border-white/5">
           <div className="container mx-auto px-6">
                <div className="text-center mb-12 md:mb-20">
                    <div className="text-[10px] font-bold tracking-[0.3em] text-stone-500 uppercase mb-4">NĂNG LỰC CỐT LÕI</div>
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-6 text-white">Lĩnh Vực Chuyên Môn</h2>
                </div>
                
                <div className="flex flex-wrap gap-6 md:gap-8 justify-center">
                    <DisciplineCard 
                        title="VFX" 
                        icon={Layers}
                        delay="0s" 
                        description="Tích hợp CGI chuyên nghiệp và compositing vô hình, mang những điều không tưởng vào đời thực."
                    />
                    <DisciplineCard 
                        title="Nhiếp Ảnh" 
                        icon={Camera}
                        delay="0.1s" 
                        description="Bắt trọn những khoảnh khắc điện ảnh với điểm nhấn vào ánh sáng kịch tính và tâm hồn câu chuyện."
                    />
                    <DisciplineCard 
                        title="Hậu Kỳ" 
                        icon={Film}
                        delay="0.2s" 
                        description="Dòng chảy dẫn chuyện mượt mà và kỹ thuật chỉnh màu nâng cao định hình cảm xúc cho tác phẩm."
                    />
                    <DisciplineCard 
                        title="Thiết Kế" 
                        icon={PenTool}
                        delay="0.3s" 
                        description="Nhận diện thương hiệu tối giản và thiết kế giao diện số ưu tiên tính thẩm mỹ và trải nghiệm người dùng."
                    />
                </div>
                <div className="text-center mt-16 md:mt-20">
                    <a href="https://kunichiro.art" className="inline-flex items-center gap-4 text-nobel-gold font-bold text-[9px] md:text-[10px] tracking-[0.4em] hover:text-white transition-all">
                        KHÁM PHÁ TOÀN BỘ SHOWREEL <TrendingUp size={16} />
                    </a>
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-black text-stone-500 py-16 md:py-24 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-start gap-12 md:gap-16">
            <div className="max-w-md">
                <div className="text-white font-serif font-bold text-3xl md:text-4xl mb-4 tracking-[0.1em]">KUNICHIRO.</div>
                <p className="text-sm leading-relaxed mb-8 font-light">
                    Kỹ sư thị giác và Giám đốc sáng tạo hoạt động tại Việt Nam. Chuyên sâu về sự giao thoa giữa công nghệ và điện ảnh.
                </p>
                <div className="flex flex-wrap gap-6 md:gap-8 text-[9px] md:text-[10px] font-bold tracking-widest uppercase">
                     <motion.a 
                        href="#" 
                        whileHover={{ scale: 1.1, color: '#C5A059' }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="transition-colors cursor-pointer"
                     >
                       Instagram
                     </motion.a>
                     <motion.a 
                        href="#" 
                        whileHover={{ scale: 1.1, color: '#C5A059' }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="transition-colors cursor-pointer"
                     >
                       Behance
                     </motion.a>
                     <motion.a 
                        href="#" 
                        whileHover={{ scale: 1.1, color: '#C5A059' }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="transition-colors cursor-pointer"
                     >
                       LinkedIn
                     </motion.a>
                </div>
            </div>
            <div className="flex flex-col gap-4 w-full lg:w-auto lg:text-right">
                <div className="text-[10px] uppercase tracking-widest text-stone-600 mb-2">Liên hệ công việc</div>
                <a href="mailto:contact@kunichiro.art" className="text-2xl md:text-3xl font-serif text-white hover:text-nobel-gold transition-colors break-words">hello@kunichiro.art</a>
                <p className="text-sm font-light">Sẵn sàng cho các dự án quốc tế & VFX từ xa.</p>
            </div>
        </div>
        <div className="container mx-auto px-6 mt-16 md:mt-24 flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[9px] uppercase tracking-[0.5em] text-stone-800 gap-4 text-center md:text-left">
            <div>© {new Date().getFullYear()} KUNICHIRO DIGITAL</div>
            <div className="italic">Est. MMXV</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
