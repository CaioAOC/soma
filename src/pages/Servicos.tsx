import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import { FileText, Mic, BarChart3, Sparkles, Zap, Target, Bot, Globe } from 'lucide-react';

export function Servicos() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      icon: FileText,
      title: 'Linhas editoriais',
      description: 'Planejamento, roteiro, gravação e edição de vídeos e carrosséis com consistência estética e narrativa e foco em resultados.',
      items: [
        'Planejamento editorial completo',
        'Roteiros profissionais',
        'Gravação com equipamento premium',
        'Edição com identidade visual única',
        'Publicação em múltiplas plataformas',
        'Análise de performance',
      ],
      color: '#8c52ff',
      gradient: 'linear-gradient(135deg, #8c52ff, #a77bff)',
    },
    {
      id: 2,
      icon: Mic,
      title: 'Podcasts onde você estiver',
      description: 'Estúdio móvel completo, gravação em 1 ou 2 diárias, cortes diários e postagem em todas as plataformas.',
      items: [
        'Estúdio móvel completo',
        'Gravação em qualquer local',
        'Até 4 participantes por episódio',
        'Edição profissional de áudio e vídeo',
        'Cortes otimizados para redes sociais',
        'Distribuição em todas as plataformas',
      ],
      color: '#9f6fff',
      gradient: 'linear-gradient(135deg, #9f6fff, #b27dff)',
    },
    {
      id: 3,
      icon: BarChart3,
      title: 'Marketing e performance',
      description: 'Análise estratégica, projeções e tráfego pago para maximizar resultados e otimizar investimentos.',
      items: [
        'Análise SWOT detalhada',
        'Projeções de vendas e alcance',
        'Gestão de tráfego pago',
        'Relatórios semanais de performance',
        'Estratégias de conversão avançadas',
        'Otimização contínua de campanhas',
      ],
      color: '#b27dff',
      gradient: 'linear-gradient(135deg, #b27dff, #c58aff)',
    },
    {
      id: 4,
      icon: Bot,
      title: 'Sistemas & Automações',
      description: 'Chatbots inteligentes, sistemas personalizados e integrações para escalar seu negócio com eficiência.',
      items: [
        'Chatbots para Instagram/WhatsApp',
        'Sistemas internos personalizados',
        'Automação de processos operacionais',
        'Integração entre plataformas',
        'Diagnóstico estratégico completo',
        'Implementação e suporte contínuo',
      ],
      color: '#8c52ff',
      gradient: 'linear-gradient(135deg, #8c52ff, #a77bff)',
    },
    {
      id: 5,
      icon: Globe,
      title: 'Sites Premium',
      description: 'Sites estratégicos que convertem visitantes em clientes com design exclusivo e experiência otimizada.',
      items: [
        'Diagnóstico e planejamento estratégico',
        'Design UX/UI personalizado',
        'Desenvolvimento responsivo mobile-first',
        'Otimização SEO e performance',
        'Integração com CRM e redes sociais',
        'Entrega completa e suporte',
      ],
      color: '#9f6fff',
      gradient: 'linear-gradient(135deg, #9f6fff, #b27dff)',
    },
  ];

  const benefits = [
    {
      icon: Sparkles,
      title: 'Estética premium',
      description: 'Identidade visual única e consistente em todos os conteúdos',
      color: '#8c52ff',
    },
    {
      icon: Zap,
      title: 'Entrega rápida',
      description: 'Processo otimizado para máxima eficiência e qualidade',
      color: '#9f6fff',
    },
    {
      icon: Target,
      title: 'Foco em resultados',
      description: 'Métricas claras e acompanhamento constante de performance',
      color: '#b27dff',
    },
  ];

  return (
    <div className="container services" style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '80px', paddingBottom: '80px' }}>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="kicker" style={{ fontSize: '12px' }}>NOSSOS SERVIÇOS</div>
        <h1 style={{ fontSize: '44px', color: 'var(--purple)', margin: '12px 0 24px' }}>O que fazemos</h1>
        <p style={{ color: 'var(--muted)', fontSize: '18px', maxWidth: '64ch', marginBottom: '48px' }}>
          Criamos conteúdo de alta qualidade com foco em resultados reais. Da estratégia à execução, cuidamos de cada detalhe com a estética SOMA.
        </p>
      </motion.div>

      <div style={{ position: 'relative', marginBottom: '64px', perspective: '1000px' }}>
        {/* Primeira linha - 3 serviços */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '24px', 
          marginBottom: '24px' 
        }}>
          {services.slice(0, 3).map((service, index) => (
            <ServiceCard 
              key={service.id}
              service={service}
              index={index}
              hoveredService={hoveredService}
              setHoveredService={setHoveredService}
              hoveredIcon={hoveredIcon}
              setHoveredIcon={setHoveredIcon}
            />
          ))}
        </div>

        {/* Segunda linha - 2 serviços (centralizados) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '24px',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {services.slice(3, 5).map((service, index) => (
            <ServiceCard 
              key={service.id}
              service={service}
              index={index + 3}
              hoveredService={hoveredService}
              setHoveredService={setHoveredService}
              hoveredIcon={hoveredIcon}
              setHoveredIcon={setHoveredIcon}
            />
          ))}
        </div>
      </div>

      {/* Benefícios Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{
          padding: '40px',
          borderRadius: '12px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(180deg, rgba(140,82,255,0.06), rgba(255,255,255,0.01))',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '64px',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ color: 'var(--purple)', margin: '0 0 24px', fontSize: '28px', textAlign: 'center' }}>
            Por que escolher a SOMA?
          </h3>

          <div className="grid3" style={{ gap: '20px' }}>
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: hoveredBenefit === index ? 1.08 : 1,
                    y: hoveredBenefit === index ? -8 : 0,
                  }}
                  transition={{
                    duration: hoveredBenefit === index ? 0.2 : 0.12 // AJUSTADO: 0.2s expandir, 0.12s retrair
                  }}
                  onHoverStart={() => setHoveredBenefit(index)}
                  onHoverEnd={() => setHoveredBenefit(null)}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    transition: { duration: 0.2 } // AJUSTADO: 0.2s
                  }}
                  style={{
                    padding: '24px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--glass-border)',
                    cursor: 'pointer',
                    transition: 'all 0.12s ease',
                    textAlign: 'center',
                  }}
                >
                  {/* Container do ícone COM ANIMAÇÃO DA HOME/PROCESSO/PORTFOLIO */}
                  <motion.div
                    onHoverStart={() => setHoveredIcon(-index-1)}
                    onHoverEnd={() => setHoveredIcon(null)}
                    animate={{ 
                      rotate: hoveredIcon === -index-1 ? 360 : 0,
                      scale: hoveredIcon === -index-1 ? 1.1 : 1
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
                      width: '48px',
                      height: '48px',
                      borderRadius: '10px',
                      background: hoveredBenefit === index
                        ? `linear-gradient(135deg, ${benefit.color}ff, ${benefit.color}cc)`
                        : `linear-gradient(135deg, ${benefit.color}, ${benefit.color}dd)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                      boxShadow: hoveredBenefit === index
                        ? `0 12px 32px ${benefit.color}60, 0 0 20px ${benefit.color}40`
                        : `0 8px 24px ${benefit.color}40`,
                      transformStyle: 'preserve-3d',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                  >
                    {/* Efeito de brilho atrás do ícone (da Home) */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '10px',
                      background: `radial-gradient(circle at center, ${benefit.color}60 0%, transparent 70%)`,
                      filter: 'blur(8px)',
                      opacity: hoveredBenefit === index ? 0.8 : 0.3,
                      transition: 'opacity 0.3s ease',
                      zIndex: 1,
                    }} />
                    
                    {/* Ícone com efeito de levitação (da Home) */}
                    <motion.div
                      animate={{
                        y: hoveredBenefit === index ? [-2, 2, -2] : 0,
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
                        size={24} 
                        color="#0b0612" 
                        strokeWidth={2.5}
                        style={{
                          filter: hoveredBenefit === index ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                          transition: 'filter 0.3s ease'
                        }}
                      />
                    </motion.div>
                    
                    {/* Efeito de partículas no hover (da Home) */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '10px',
                      background: `radial-gradient(circle at 50% 50%, transparent 30%, ${benefit.color}20 70%)`,
                      opacity: hoveredBenefit === index ? 1 : 0,
                      transition: 'opacity 0.3s ease',
                      zIndex: 0,
                    }} />
                  </motion.div>

                  <h4 style={{ margin: '0 0 8px', fontSize: '15px', color: 'var(--white)' }}>{benefit.title}</h4>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '13px', lineHeight: 1.5 }}>
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          padding: '48px',
          borderRadius: '16px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(135deg, rgba(140,82,255,0.08), rgba(167,123,255,0.04))',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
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
            Pronto para começar?
          </h3>
          <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            Veja nossos pacotes ou entre em contato para uma proposta personalizada.
          </p>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/pacotes">
              <motion.button 
                className="cta-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                style={{ fontSize: '16px', padding: '14px 32px' }}
              >
                Ver Pacotes
              </motion.button>
            </Link>
            <Link to="/contato">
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
                Falar com a SOMA
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>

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

// Componente de Card de Serviço (reutilizável) - VELOCIDADES AJUSTADAS
function ServiceCard({ service, index, hoveredService, setHoveredService, hoveredIcon, setHoveredIcon }) {
  const Icon = service.icon;
  
  return (
    <motion.div
      key={service.id}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: hoveredService === service.id ? 1.05 : 1,
        rotateY: hoveredService === service.id ? 5 : 0,
      }}
      transition={{ 
        duration: hoveredService === service.id ? 0.2 : 0.12, // AJUSTADO: 0.2s expandir, 0.12s retrair
        delay: index * 0.1,
        type: 'spring',
        stiffness: 100 
      }}
      onHoverStart={() => setHoveredService(service.id)}
      onHoverEnd={() => setHoveredService(null)}
      whileHover={{ 
        y: -10, 
        z: 30,
        transition: { duration: 0.2 } // AJUSTADO: 0.2s
      }}
      style={{
        padding: '32px',
        borderRadius: '16px',
        background: hoveredService === service.id
          ? `linear-gradient(180deg, ${service.color}15, rgba(255,255,255,0.02))`
          : 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
        border: hoveredService === service.id
          ? `1px solid ${service.color}50`
          : '1px solid var(--glass-border)',
        boxShadow: hoveredService === service.id
          ? `0 24px 60px rgba(0,0,0,0.6), 0 0 40px ${service.color}20`
          : '0 8px 30px rgba(0,0,0,0.4)',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        transition: 'background 0.15s ease, border 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease',
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {/* Container do ícone COM ANIMAÇÃO DA HOME/PROCESSO/PORTFOLIO */}
      <motion.div
        onHoverStart={() => setHoveredIcon(service.id)}
        onHoverEnd={() => setHoveredIcon(null)}
        animate={{ 
          rotate: hoveredIcon === service.id ? 360 : 0,
          scale: hoveredIcon === service.id ? 1.1 : 1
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
          width: '56px',
          height: '56px',
          borderRadius: '12px',
          background: hoveredService === service.id
            ? `linear-gradient(135deg, ${service.color}ff, ${service.color}cc)`
            : service.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px',
          boxShadow: hoveredService === service.id
            ? `0 12px 32px ${service.color}60, 0 0 20px ${service.color}40`
            : `0 8px 24px ${service.color}40`,
          transformStyle: 'preserve-3d',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        {/* Efeito de brilho atrás do ícone (da Home) */}
        <div style={{
          position: 'absolute',
          inset: '0',
          borderRadius: '12px',
          background: `radial-gradient(circle at center, ${service.color}60 0%, transparent 70%)`,
          filter: 'blur(8px)',
          opacity: hoveredService === service.id ? 0.8 : 0.3,
          transition: 'opacity 0.3s ease',
          zIndex: 1,
        }} />
        
        {/* Ícone com efeito de levitação (da Home) */}
        <motion.div
          animate={{
            y: hoveredService === service.id ? [-2, 2, -2] : 0,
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
            size={28} 
            color="#0b0612" 
            strokeWidth={2.5}
            style={{
              filter: hoveredService === service.id ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
              transition: 'filter 0.3s ease'
            }}
          />
        </motion.div>
        
        {/* Efeito de partículas no hover (da Home) */}
        <div style={{
          position: 'absolute',
          inset: '0',
          borderRadius: '12px',
          background: `radial-gradient(circle at 50% 50%, transparent 30%, ${service.color}20 70%)`,
          opacity: hoveredService === service.id ? 1 : 0,
          transition: 'opacity 0.3s ease',
          zIndex: 0,
        }} />
      </motion.div>

      <h2 style={{ margin: '0 0 16px', fontSize: '24px', color: 'var(--white)' }}>{service.title}</h2>
      <p style={{ fontSize: '15px', marginBottom: '20px', lineHeight: 1.6, color: 'var(--muted)' }}>
        {service.description}
      </p>
      
      <ul style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8, margin: 0, paddingLeft: 0, listStyle: 'none' }}>
        {service.items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.4 + i * 0.05 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '8px',
            }}
          >
            <div
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: service.color,
                boxShadow: `0 0 8px ${service.color}`,
                flexShrink: 0,
              }}
            />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}