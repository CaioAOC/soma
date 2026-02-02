import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Mic, Sparkles, TrendingUp, Zap, Eye, BarChart3, Users, Target } from 'lucide-react';

export function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const projects = [
    {
      title: 'Podcast Empresarial',
      category: 'Podcast',
      description: 'Série de 12 episódios com líderes do setor tech',
      metrics: '150K+ views • 8K+ engajamento',
      icon: Mic,
      color: '#8c52ff'
    },
    {
      title: 'Linha Editorial - Saúde',
      category: 'Conteúdo',
      description: 'Produção mensal de vídeos e carrosséis educativos',
      metrics: '200K+ alcance • 15% taxa conversão',
      icon: Sparkles,
      color: '#9f6fff'
    },
    {
      title: 'Campanha de Lançamento',
      category: 'Performance',
      description: 'Estratégia completa com tráfego pago e automação',
      metrics: 'R$ 500K+ em vendas • ROAS 4.2x',
      icon: TrendingUp,
      color: '#b27dff'
    },
    {
      title: 'Podcast Lifestyle',
      category: 'Podcast',
      description: 'Produção semanal com convidados especiais',
      metrics: '80K+ plays • Top 10 no Spotify',
      icon: Mic,
      color: '#8c52ff'
    },
    {
      title: 'Conteúdo para E-commerce',
      category: 'Conteúdo',
      description: 'Vídeos de produto e reviews mensais',
      metrics: '300K+ impressões • 22% CTR',
      icon: Sparkles,
      color: '#9f6fff'
    },
    {
      title: 'Automação WhatsApp',
      category: 'Performance',
      description: 'Chatbot e funil de vendas automatizado',
      metrics: '1.2K leads/mês • 35% conversão',
      icon: Zap,
      color: '#b27dff'
    }
  ];

  const stats = [
    {
      icon: Eye,
      value: '50+',
      label: 'Projetos entregues',
      color: '#8c52ff'
    },
    {
      icon: BarChart3,
      value: '98%',
      label: 'Taxa de satisfação',
      color: '#9f6fff'
    },
    {
      icon: Users,
      value: '5+',
      label: 'Estados atendidos',
      color: '#b27dff'
    },
    {
      icon: Target,
      value: '15+',
      label: 'Setores atendidos',
      color: '#c58aff'
    }
  ];

  return (
    <div className="container portfolio" style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '80px', paddingBottom: '80px' }}>
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="kicker" style={{ fontSize: '12px' }}>NOSSO TRABALHO</div>
        <h1 style={{ fontSize: '44px', color: 'var(--white)', margin: '12px 0 24px' }}>Portfólio</h1>
        <p style={{ color: 'var(--muted)', fontSize: '18px', maxWidth: '64ch', marginBottom: '48px' }}>
          Confira alguns dos projetos que desenvolvemos para nossos clientes. Resultados reais, com métricas comprovadas.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="portfolio-grid" style={{ gap: '24px', marginBottom: '64px' }}>
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={{
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: hoveredProject === index ? 1.05 : 1,
                rotateY: hoveredProject === index ? 5 : 0,
              }}
              transition={{ duration: hoveredProject === index ? 0.2 : 0.12, type: 'spring', stiffness: 100 }}
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
              whileHover={{ y: -10, z: 30 }}
              style={{
                padding: '0',
                overflow: 'hidden',
                cursor: 'pointer',
                borderRadius: '12px',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
                border: '1px solid var(--glass-border)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                transition: 'background 0.15s ease, border 0.15s ease, box-shadow 0.15s ease',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transformStyle: 'preserve-3d',
                position: 'relative',
              }}
            >
              {/* Thumbnail with Icon */}
              <div 
                style={{ 
                  height: '200px', 
                  margin: 0, 
                  borderRadius: '12px 12px 0 0',
                  background: `linear-gradient(135deg, ${project.color}, ${project.color}dd)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  inset: '0',
                  background: `radial-gradient(circle at 30% 20%, ${project.color}40 0%, transparent 70%)`,
                  opacity: 0.5,
                }} />
                
                {/* Container do ícone COM ANIMAÇÃO DA HOME/PROCESSO */}
                <motion.div
                  onHoverStart={() => setHoveredIcon(index)}
                  onHoverEnd={() => setHoveredIcon(null)}
                  animate={{ 
                    rotate: hoveredIcon === index ? 360 : 0,
                    scale: hoveredIcon === index ? 1.1 : 1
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
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'rgba(11, 6, 18, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                    transformStyle: 'preserve-3d',
                    position: 'relative',
                    overflow: 'hidden',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    zIndex: 2,
                    cursor: 'pointer'
                  }}
                >
                  {/* Efeito de brilho atrás do ícone (da Processo) */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at center, ${project.color}60 0%, transparent 70%)`,
                    filter: 'blur(8px)',
                    opacity: hoveredProject === index ? 0.8 : 0.3,
                    transition: 'opacity 0.3s ease',
                    zIndex: 1,
                  }} />
                  
                  {/* Ícone com efeito de levitação (da Processo) */}
                  <motion.div
                    animate={{
                      y: hoveredProject === index ? [-2, 2, -2] : 0,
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
                      color="#FFFFFF" 
                      strokeWidth={2.5}
                      style={{
                        filter: hoveredProject === index ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                        transition: 'filter 0.3s ease'
                      }}
                    />
                  </motion.div>
                  
                  {/* Efeito de partículas no hover (da Processo) */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '12px',
                    background: `radial-gradient(circle at 50% 50%, transparent 30%, ${project.color}20 70%)`,
                    opacity: hoveredProject === index ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    zIndex: 0,
                  }} />
                </motion.div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '12px', color: project.color, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {project.category}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '18px', color: 'var(--white)' }}>{project.title}</h3>
                <p style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--muted)', flexGrow: 1, lineHeight: 1.5 }}>
                  {project.description}
                </p>
                <div style={{ fontSize: '13px', color: 'var(--muted)', borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
                  📊 {project.metrics}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats Section */}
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
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
            <div>
              <h3 style={{ color: 'var(--purple)', margin: '0 0 16px' }}>Nossos números</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '24px', lineHeight: 1.6 }}>
                Trabalhamos com empresas de diversos setores, desde startups até grandes corporações. Cada projeto é único e recebe atenção personalizada.
              </p>
              
              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: 1,
                        scale: hoveredStat === index ? 1.08 : 1,
                        y: hoveredStat === index ? -8 : 0,
                      }}
                      transition={{
                        duration: hoveredStat === index ? 0.20 : 0.06
                      }}
                      onHoverStart={() => setHoveredStat(index)}
                      onHoverEnd={() => setHoveredStat(null)}
                      whileHover={{
                        scale: 1.08,
                        y: -8,
                        transition: { duration: 0.20 }
                      }}
                      style={{
                        padding: '16px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--glass-border)',
                        cursor: 'pointer',
                        transition: 'all 0.12s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {/* Container do ícone COM ANIMAÇÃO DA HOME/PROCESSO */}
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
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            background: hoveredStat === index
                              ? `linear-gradient(135deg, ${stat.color}ff, ${stat.color}cc)`
                              : `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            cursor: 'pointer',
                            boxShadow: hoveredStat === index
                              ? `0 12px 32px ${stat.color}60, 0 0 20px ${stat.color}40`
                              : `0 8px 24px ${stat.color}40`,
                            transformStyle: 'preserve-3d',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                        >
                          {/* Efeito de brilho atrás do ícone (da Processo) */}
                          <div style={{
                            position: 'absolute',
                            inset: '0',
                            borderRadius: '8px',
                            background: `radial-gradient(circle at center, ${stat.color}60 0%, transparent 70%)`,
                            filter: 'blur(8px)',
                            opacity: hoveredStat === index ? 0.8 : 0.3,
                            transition: 'opacity 0.3s ease',
                            zIndex: 1,
                          }} />
                          
                          {/* Ícone com efeito de levitação (da Processo) */}
                          <motion.div
                            animate={{
                              y: hoveredStat === index ? [-2, 2, -2] : 0,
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
                              size={20} 
                              color="#0b0612" 
                              strokeWidth={2.5}
                              style={{
                                filter: hoveredStat === index ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                                transition: 'filter 0.3s ease'
                              }}
                            />
                          </motion.div>
                          
                          {/* Efeito de partículas no hover (da Processo) */}
                          <div style={{
                            position: 'absolute',
                            inset: '0',
                            borderRadius: '8px',
                            background: `radial-gradient(circle at 50% 50%, transparent 30%, ${stat.color}20 70%)`,
                            opacity: hoveredStat === index ? 1 : 0,
                            transition: 'opacity 0.3s ease',
                            zIndex: 0,
                          }} />
                        </motion.div>
                        <div>
                          <div style={{ color: 'var(--white)', fontSize: '20px', fontWeight: 'bold', lineHeight: 1.2 }}>
                            {stat.value}
                          </div>
                          <div style={{ color: 'var(--muted)', fontSize: '12px', lineHeight: 1.2 }}>
                            {stat.label}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <div>
              <h4 style={{ margin: '0 0 12px', color: 'var(--white)' }}>Quer ver seu projeto aqui?</h4>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '20px' }}>
                Vamos conversar sobre como podemos ajudar você a alcançar resultados incríveis. Entre em contato e transforme sua presença digital.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/contato">
                  <motion.button 
                    className="cta-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                  >
                    Iniciar meu projeto
                  </motion.button>
                </Link>
                <Link to="/processo">
                  <motion.button
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      padding: '10px 16px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      color: 'var(--white)',
                      fontSize: '14px'
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                  >
                    Ver nosso processo
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}