import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ClipboardList, Calendar, Video, Sparkles, Upload, BarChart3, MessageSquare, Target } from 'lucide-react';

export function Processo() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      emoji: '1️⃣',
      icon: ClipboardList,
      title: 'Briefing',
      description: 'Formulário + call inicial para definir tom, quadros e metas. Entendemos seu negócio, público-alvo e objetivos.',
      items: [
        'Análise do negócio e mercado',
        'Definição de objetivos e KPIs',
        'Identificação do público-alvo',
        'Alinhamento de tom e estética',
      ],
      color: '#8c52ff',
    },
    {
      id: 2,
      emoji: '2️⃣',
      icon: Calendar,
      title: 'Planejamento',
      description: 'Editorial da semana e roteiros piloto para aprovação. Criamos um calendário estratégico de conteúdo.',
      items: [
        'Calendário editorial detalhado',
        'Roteiros e pautas aprovados',
        'Definição de formatos e quadros',
        'Cronograma de produção',
      ],
      color: '#9760ff',
    },
    {
      id: 3,
      emoji: '3️⃣',
      icon: Video,
      title: 'Gravação',
      description: 'Diária(s) com equipe, câmeras, luz e áudio onde você estiver. Levamos o estúdio até você.',
      items: [
        'Equipamento profissional completo',
        'Equipe técnica especializada',
        'Gravação em qualquer local',
        'Direção e orientação durante gravação',
      ],
      color: '#a36dff',
    },
    {
      id: 4,
      emoji: '4️⃣',
      icon: Sparkles,
      title: 'Edição',
      description: 'Pilotos aprovados → lote massivo + cortes otimizados. Edição profissional com a estética SOMA.',
      items: [
        'Edição com identidade visual única',
        'Cortes otimizados para cada plataforma',
        'Legendas e motion graphics',
        'Revisões até aprovação final',
      ],
      color: '#af7bff',
    },
    {
      id: 5,
      emoji: '5️⃣',
      icon: Upload,
      title: 'Publicação',
      description: 'Postagem (quando incluída) e relatório com próximos passos. Acompanhamento contínuo de performance.',
      items: [
        'Publicação em todas as plataformas',
        'Otimização de títulos e descrições',
        'Relatórios de performance',
        'Recomendações estratégicas',
      ],
      color: '#bb88ff',
    },
  ];

  const benefits = [
    {
      icon: BarChart3,
      title: 'Relatórios regulares',
      description: 'Acompanhe o desempenho do conteúdo em tempo real',
      color: '#8c52ff',
    },
    {
      icon: MessageSquare,
      title: 'Calls de alinhamento',
      description: 'Reuniões periódicas para ajustes e melhorias',
      color: '#9f6fff',
    },
    {
      icon: Target,
      title: 'Otimização contínua',
      description: 'Ajustamos a estratégia com base nos resultados',
      color: '#b27dff',
    },
  ];

  return (
    <div className="container process" style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '80px', paddingBottom: '80px' }}>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="kicker" style={{ fontSize: '12px' }}>COMO TRABALHAMOS</div>
        <h1 style={{ fontSize: '44px', color: 'var(--purple)', margin: '12px 0 24px' }}>Nosso processo em 5 passos</h1>
        <p style={{ color: 'var(--muted)', fontSize: '18px', maxWidth: '64ch', marginBottom: '48px' }}>
          Um processo testado e otimizado para garantir qualidade, eficiência e resultados reais para o seu projeto.
        </p>
      </motion.div>

      <div style={{ position: 'relative', marginBottom: '64px' }}>
        {/* LINHA ROXA REMOVIDA AQUI */}
        
        <div className="steps" style={{ gap: '20px', position: 'relative', zIndex: 1 }}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: hoveredStep === step.id ? 1.05 : 1,
                  rotateY: hoveredStep === step.id ? 5 : 0,
                }}
                transition={{ duration: hoveredStep === step.id ? 0.2 : 0.12, type: 'spring', stiffness: 100 }}
                onHoverStart={() => setHoveredStep(step.id)}
                onHoverEnd={() => setHoveredStep(null)}
                whileHover={{ y: -10, z: 30 }}
                className="step"
                style={{
                  padding: '28px',
                  background: hoveredStep === step.id
                    ? `linear-gradient(180deg, ${step.color}15, rgba(255,255,255,0.02))`
                    : 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
                  border: hoveredStep === step.id
                    ? `1px solid ${step.color}50`
                    : '1px solid var(--glass-border)',
                  boxShadow: hoveredStep === step.id
                    ? `0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${step.color}20`
                    : '0 8px 20px rgba(0,0,0,0.3)',
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d',
                  transition: 'background 0.15s ease, border 0.15s ease, box-shadow 0.15s ease',
                  position: 'relative',
                }}
              >
                <motion.div
                  animate={{ scale: hoveredStep === step.id ? 1.3 : 1 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '20px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}dd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 900,
                    color: '#0b0612',
                    boxShadow: `0 8px 20px ${step.color}40`,
                    border: '2px solid rgba(7,6,7,0.8)',
                  }}
                >
                  {step.id}
                </motion.div>

                {/* Container do ícone COM ANIMAÇÃO COPIADA DA HOME */}
                <motion.div
                  onHoverStart={() => setHoveredIcon(step.id)}
                  onHoverEnd={() => setHoveredIcon(null)}
                  animate={{ 
                    rotate: hoveredIcon === step.id ? 360 : 0,
                    scale: hoveredIcon === step.id ? 1.1 : 1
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
                    background: hoveredStep === step.id
                      ? `linear-gradient(135deg, ${step.color}ff, ${step.color}cc)`
                      : `linear-gradient(135deg, ${step.color}, ${step.color}dd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                    boxShadow: hoveredStep === step.id
                      ? `0 12px 32px ${step.color}60, 0 0 20px ${step.color}40`
                      : `0 8px 24px ${step.color}30`,
                    transformStyle: 'preserve-3d',
                    position: 'relative',
                    overflow: 'hidden',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                >
                  {/* Efeito de brilho atrás do ícone (da Home) */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at center, ${step.color}60 0%, transparent 70%)`,
                    filter: 'blur(8px)',
                    opacity: hoveredStep === step.id ? 0.8 : 0.3,
                    transition: 'opacity 0.3s ease',
                    zIndex: 1,
                  }} />
                  
                  {/* Ícone com efeito de levitação (da Home) */}
                  <motion.div
                    animate={{
                      y: hoveredStep === step.id ? [-2, 2, -2] : 0,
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
                        filter: hoveredStep === step.id ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                        transition: 'filter 0.3s ease'
                      }}
                    />
                  </motion.div>
                  
                  {/* Efeito de partículas no hover (da Home) */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at 50% 50%, transparent 30%, ${step.color}20 70%)`,
                    opacity: hoveredStep === step.id ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    zIndex: 0,
                  }} />
                </motion.div>

                <h3 style={{ fontSize: '20px', margin: '0 0 12px', color: 'var(--white)' }}>{step.title}</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--muted)' }}>{step.description}</p>

                <ul style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '16px', lineHeight: 1.6, paddingLeft: 0, listStyle: 'none' }}>
                  {step.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 + 0.4 + i * 0.05 }}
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
                          background: step.color,
                          boxShadow: `0 0 8px ${step.color}`,
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Painéis de baixo - PADRONIZADO COM SERVIÇOS */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          padding: '40px',
          borderRadius: '12px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(180deg, rgba(140,82,255,0.06), rgba(255,255,255,0.01))',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '64px', /* Adicionado margin bottom */
        }}
      >

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ color: 'var(--purple)', margin: '0 0 24px', fontSize: '28px', textAlign: 'center' }}> {/* textAlign: 'center' adicionado */}
            Transparência e comunicação constante
          </h3>

          <div className="grid3" style={{ gap: '20px', marginBottom: '32px' }}> {/* gap: '16px' → '20px' */}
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
                    duration: hoveredBenefit === index ? 0.20 : 0.06
                  }}
                  onHoverStart={() => setHoveredBenefit(index)}
                  onHoverEnd={() => setHoveredBenefit(null)}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    transition: { duration: 0.20 }
                  }}
                  style={{
                    padding: '24px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--glass-border)',
                    cursor: 'pointer',
                    transition: 'all 0.12s ease',
                    textAlign: 'center', /* Adicionado */
                  }}
                >
                  {/* Container do ícone COM ANIMAÇÃO COPIADA DA HOME */}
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
                      margin: '0 auto 12px', /* marginBottom: '12px' → margin: '0 auto 12px' */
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

      {/* CTA Section - PADRONIZADO COM SERVIÇOS */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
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
                Agendar reunião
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