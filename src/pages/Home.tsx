import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Sparkles, Zap, Mic, TrendingUp, Globe, Bot } from 'lucide-react';

export function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);
  
  const packages = [
    {
      id: 1,
      title: 'Pacote Essencial',
      subtitle: 'Editoria Mensal',
      price: 'R$ 8.500',
      description: 'Ideal para começar sua presença digital com conteúdo consistente e profissional.',
      highlights: ['8 vídeos curtos', '8 carrosséis', '4 estáticos', 'Calls quinzenais'],
      icon: Sparkles,
      color: '#8c52ff',
    },
    {
      id: 2,
      title: 'Editoria PRO',
      subtitle: 'Conteúdo + Performance',
      price: 'R$ 12.500',
      description: 'Solução completa com análise avançada, otimização de resultados e gestão estratégica de conteúdo.',
      highlights: [
        '12 vídeos curtos',
        '12 carrosséis',
        'SWOT & Tráfego pago',
        'Calls Semanais'
      ],
      icon: TrendingUp,
      color: '#a77bff',
      popular: true,
    },
    {
      id: 3,
      title: 'Pacote Podcast',
      subtitle: 'Produção e publicação',
      price: 'R$ 7.000',
      description: 'Transforme suas ideias em episódios profissionais com edição e distribuição completa.',
      highlights: ['1 diária de gravação', '4 episódios/mês', '~60 cortes mensais', 'Postagem em todas plataformas'],
      icon: Mic,
      color: '#8c52ff',
    },
    {
      id: 4,
      title: 'Podcast PRO',
      subtitle: 'Presença em podcast',
      price: 'R$ 10.000',
      description: 'Escale sua produção com mais gravações e conteúdo para maximizar alcance.',
      highlights: ['2 diárias de gravação', '8 episódios/mês', '~40 cortes mensais', 'Planejamento mensal'],
      icon: Zap,
      color: '#a77bff',
    },
    // NOVOS PACOTES MESCLADOS - CORRIGIDOS
    {
      id: 5,
      title: 'Sites Premium',
      subtitle: 'Experiências Digitais',
      price: 'A combinar',
      description: 'Sites estratégicos que convertem visitantes em clientes com design exclusivo.',
      highlights: ['Design personalizado', 'Site responsivo', 'SEO otimizado', 'Integração CRM'],
      icon: Globe,
      color: '#a77bff',
      badge: 'Novo',
    },
    {
      id: 6,
      title: 'Automação PRO',
      subtitle: 'Sistemas Inteligentes',
      price: 'A combinar',
      description: 'Automatize processos e ganhe escala sem aumentar sua equipe.',
      highlights: ['Chatbots IA', 'Apps internos', 'Integrações API', 'Automação completa'],
      icon: Bot,
      color: '#a77bff',
      featured: true,
      badge: 'Mais Vendido',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="container relative z-10" style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="kicker" style={{ fontSize: '13px', marginBottom: '16px' }}>
            CONTEÚDO COM ESTÉTICA PREMIUM
          </div>
          <h1 style={{ fontSize: '56px', lineHeight: 1.1, margin: '0 0 24px', color: 'var(--white)' }}>
            Conteúdo que <span style={{ background: 'linear-gradient(135deg, var(--purple), var(--purple-2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>transforma</span> sua presença digital
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--muted)', maxWidth: '700px', margin: '0 auto 40px' }}>
            Produzimos linhas editoriais e podcasts com a estética Liquid Glass. Gravamos, editamos, publicamos e acompanhamos a performance.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contato">
              <motion.button 
                className="cta-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{ fontSize: '16px', padding: '14px 32px' }}
              >
                Quero falar com a SOMA
              </motion.button>
            </Link>
            <Link to="/portfolio">
              <motion.button 
                className="link-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{ 
                  background: 'rgba(255,255,255,0.04)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  padding: '14px 32px', 
                  cursor: 'pointer',
                  borderRadius: '10px',
                  color: 'var(--white)',
                  fontSize: '16px'
                }}
              >
                Ver portfólio
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 3D Floating Cards Section - TODOS OS PACOTES JUNTOS */}
      <section className="container relative z-10" style={{ paddingTop: '40px', paddingBottom: '120px' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div className="kicker" style={{ fontSize: '12px', marginBottom: '12px' }}>
            NOSSOS PACOTES
          </div>
          <h2 style={{ fontSize: '40px', color: 'var(--white)', margin: 0 }}>
            Escolha o pacote ideal para você
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--muted)', maxWidth: '600px', margin: '16px auto 0' }}>
            Conteúdo premium, sites estratégicos e automações inteligentes para escalar seu negócio
          </p>
        </motion.div>

        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '40px',
            perspective: '1000px',
            alignItems: 'stretch',
            marginTop: '30px',
          }}
        >
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            
            // Define rotação 3D baseada na posição do painel
            const getRotationEffect = (idx: number) => {
              switch(idx) {
                case 0: return { rotateY: 8, rotateX: -5 }; // Esquerda
                case 1: return { rotateY: 0, rotateX: -5 }; // Centro-esquerda (Editoria PRO)
                case 2: return { rotateY: -3, rotateX: -5 }; // Centro (Pacote Podcast)
                case 3: return { rotateY: 8, rotateX: -5 }; // Centro-direita
                case 4: return { rotateY: 0, rotateX: -5 }; // Direita-centro (Sites Premium) = Editoria PRO
                case 5: return { rotateY: -3, rotateX: -5 }; // Direita (Automação PRO) = Pacote Podcast
                default: return { rotateY: 0, rotateX: -5 };
              }
            };
            
            const rotation = getRotationEffect(index);
            const isNewPackage = pkg.id === 5 || pkg.id === 6;
            const isPopular = pkg.popular || pkg.featured;
            const isFeaturedNew = pkg.featured; // Automação PRO
            
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4, duration: 0.6 }}
                onHoverStart={() => setHoveredCard(pkg.id)}
                onHoverEnd={() => setHoveredCard(null)}
                whileHover={{ 
                  scale: isPopular ? 1.08 : 1.05,
                  rotateY: rotation.rotateY,
                  rotateX: rotation.rotateX,
                  z: isPopular ? 60 : 50,
                  transition: { duration: 0.2, ease: "easeInOut" }
                }}
                transition={{ duration: 0.05, ease: "easeInOut" }}
                style={{
                  position: 'relative',
                  padding: isPopular ? '36px' : '32px',
                  borderRadius: '16px',
                  background: hoveredCard === pkg.id 
                    ? `linear-gradient(180deg, ${pkg.color}15, rgba(255,255,255,0.02))`
                    : 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
                  border: hoveredCard === pkg.id 
                    ? `1px solid ${pkg.color}40`
                    : '1px solid var(--glass-border)',
                  boxShadow: hoveredCard === pkg.id
                    ? isPopular 
                      ? `0 35px 70px rgba(0,0,0,0.7), 0 0 50px ${pkg.color}30`
                      : `0 30px 60px rgba(0,0,0,0.7), 0 0 40px ${pkg.color}30`
                    : isPopular
                      ? `0 15px 40px rgba(0,0,0,0.5), 0 0 25px ${pkg.color}20`
                      : '0 8px 30px rgba(0,0,0,0.4)',
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d',
                  transition: 'background 0.05s ease, border 0.05s ease, box-shadow 0.05s ease, transform 0.05s ease',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transform: 'translateZ(0)',
                }}
              >
                {/* Badges para novos pacotes */}
                {pkg.badge && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    style={{
                      position: 'absolute',
                      top: '-25px',
                      right: '28px',
                      background: 'linear-gradient(135deg, #a77bff, #c29cff)',
                      color: '#0b0612',
                      padding: '10px 24px',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      boxShadow: '0 10px 30px rgba(167, 123, 255, 0.5), 0 0 15px rgba(167, 123, 255, 0.3)',
                      zIndex: 100,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {pkg.featured ? '⭐ ' : '✨ '}{pkg.badge}
                  </motion.div>
                )}

                {/* Badge original para pacotes populares */}
                {pkg.popular && !pkg.badge && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    style={{
                      position: 'absolute',
                      top: '-25px',
                      right: '28px',
                      background: 'linear-gradient(135deg, #a77bff, #c29cff)',
                      color: '#0b0612',
                      padding: '10px 24px',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      boxShadow: '0 10px 30px rgba(167, 123, 255, 0.5), 0 0 15px rgba(167, 123, 255, 0.3)',
                      zIndex: 100,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ⭐ MAIS POPULAR
                  </motion.div>
                )}

                {/* Container do ícone */}
                <motion.div
                  onHoverStart={() => setHoveredIcon(pkg.id)}
                  onHoverEnd={() => setHoveredIcon(null)}
                  animate={{ 
                    rotate: hoveredIcon === pkg.id ? 360 : 0,
                    scale: hoveredIcon === pkg.id ? (isPopular ? 1.1 : 1.05) : 1
                  }}
                  transition={{
                    rotate: {
                      duration: 0.8,
                      ease: "easeInOut",
                      rotate: { duration: 0.8 }
                    },
                    scale: {
                      duration: 0.3,
                      ease: "easeInOut"
                    }
                  }}
                  style={{
                    width: isPopular ? '64px' : '56px',
                    height: isPopular ? '64px' : '56px',
                    borderRadius: '12px',
                    background: hoveredCard === pkg.id
                      ? `linear-gradient(135deg, ${pkg.color}ff, ${pkg.color}cc)`
                      : `linear-gradient(135deg, ${pkg.color}, ${pkg.color}dd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    boxShadow: hoveredCard === pkg.id
                      ? `0 12px 32px ${pkg.color}60, 0 0 20px ${pkg.color}40`
                      : `0 8px 24px ${pkg.color}40`,
                    transformStyle: 'preserve-3d',
                    position: 'relative',
                    overflow: 'hidden',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                >
                  {/* Efeito de brilho atrás do ícone */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at center, ${pkg.color}60 0%, transparent 70%)`,
                    filter: 'blur(8px)',
                    opacity: hoveredCard === pkg.id ? 0.8 : 0.3,
                    transition: 'opacity 0.3s ease',
                    zIndex: 1,
                  }} />
                  
                  {/* Ícone com efeito de levitação */}
                  <motion.div
                    animate={{
                      y: hoveredCard === pkg.id ? [-2, 2, -2] : 0,
                    }}
                    transition={{
                      y: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        repeatType: "reverse"
                      }
                    }}
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <Icon 
                      size={isPopular ? 32 : 28} 
                      color="#0b0612" 
                      style={{
                        filter: hoveredCard === pkg.id ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                        transition: 'filter 0.3s ease'
                      }}
                    />
                  </motion.div>
                  
                  {/* Efeito de partículas no hover */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at 50% 50%, transparent 30%, ${pkg.color}20 70%)`,
                    opacity: hoveredCard === pkg.id ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    zIndex: 0,
                  }} />
                </motion.div>

                <div style={{ marginBottom: '16px', flexShrink: 0 }}>
                  <h3 style={{ 
                    fontSize: isPopular ? '26px' : '24px',
                    margin: '0 0 4px', 
                    color: 'var(--white)',
                    lineHeight: '1.2'
                  }}>
                    {pkg.title}
                  </h3>
                  <p style={{ 
                    fontSize: '13px', 
                    color: isPopular ? `${pkg.color}dd` : '#a77bff', // COR FIXA PARA SUBTÍTULO
                    margin: '0 0 12px', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.5px',
                    fontWeight: isPopular ? 600 : 400
                  }}>
                    {pkg.subtitle}
                  </p>
                  <div style={{ 
                    fontSize: isFeaturedNew ? '32px' : (isPopular ? '36px' : '32px'), // TAMANHO IGUAL PARA A COMBINAR
                    fontWeight: 900, 
                    background: `linear-gradient(135deg, ${pkg.color}, ${pkg.color}dd)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '16px',
                    lineHeight: '1'
                  }}>
                    {pkg.price}
                    {/* Remove o "/mês" para pacotes novos */}
                  </div>
                </div>

                <p style={{ 
                  fontSize: '15px', 
                  color: 'var(--muted)', 
                  lineHeight: 1.6, 
                  marginBottom: '20px',
                  flexGrow: 1
                }}>
                  {pkg.description}
                </p>

                <div style={{ marginBottom: '24px', flexShrink: 0 }}>
                  {pkg.highlights.map((highlight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.5 + i * 0.05 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: 'var(--white)',
                      }}
                    >
                      <motion.div 
                        whileHover={{ scale: 1.5, rotate: 180 }}
                        transition={{ duration: 0.3, rotate: { duration: 0.4 } }}
                        style={{ 
                          width: '6px', 
                          height: '6px', 
                          borderRadius: '50%', 
                          background: pkg.color,
                          boxShadow: `0 0 8px ${pkg.color}`,
                          flexShrink: 0
                        }} 
                      />
                      <span style={{ flex: 1 }}>{highlight}</span>
                    </motion.div>
                  ))}
                </div>

                <Link 
                  to={isNewPackage ? "/contato" : "/pacotes"} 
                  style={{ flexShrink: 0, marginTop: 'auto' }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.05, ease: "easeInOut" }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '10px',
                      border: hoveredCard === pkg.id ? `1px solid ${pkg.color}` : '1px solid rgba(255,255,255,0.1)',
                      background: hoveredCard === pkg.id 
                        ? `linear-gradient(135deg, ${pkg.color}20, transparent)`
                        : 'rgba(255,255,255,0.02)',
                      color: 'var(--white)',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 600,
                      transition: 'all 0.05s ease',
                    }}
                  >
                    {isNewPackage ? 'Marcar Reunião' : 'Ver detalhes completos'}
                  </motion.button>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          whileHover={{ 
            scale: 1.02,
            rotateY: 0,
            rotateX: -3,
            z: 30,
            transition: { duration: 0.2, ease: "easeInOut" }
          }}
          transition={{ duration: 0.05, ease: "easeInOut" }}
          style={{
            marginTop: '80px',
            padding: '48px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(140,82,255,0.08), rgba(167,123,255,0.04))',
            border: '1px solid rgba(140,82,255,0.2)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            transformStyle: 'preserve-3d',
            cursor: 'pointer',
            boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
            transition: 'box-shadow 0.05s ease, transform 0.05s ease',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(140,82,255,0.1) 0%, transparent 70%)',
            animation: 'pulse 4s ease-in-out infinite',
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h3 style={{ fontSize: '32px', color: 'var(--white)', margin: '0 0 16px' }}>
              Precisa de algo personalizado?
            </h3>
            <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
              Podemos criar um pacote sob medida para o seu projeto. Entre em contato e vamos conversar sobre suas necessidades específicas.
            </p>
            <Link to="/contato">
              <motion.button 
                className="cta-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{ fontSize: '16px', padding: '14px 32px' }}
              >
                Solicitar proposta personalizada
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
      ` }} />
    </div>
  );
}