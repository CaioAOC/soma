import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  CheckCircle, 
  Send, 
  Instagram,
  ArrowRight
} from 'lucide-react';

export function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    contato: '',
    interesse: 'Pacote Essencial',
    mensagem: ''
  });

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Obrigado, ${formData.nome || ''}! Recebemos sua mensagem. Em breve entraremos em contato.`);
    setFormData({
      nome: '',
      contato: '',
      interesse: 'Pacote Essencial',
      mensagem: ''
    });
  };

  const contactCards = [
    {
      id: 1,
      icon: Mail,
      title: 'E-mail',
      value: 'contato@soma.mktbr',
      href: 'mailto:contato@soma.mktbr',
      color: '#8c52ff',
    },
    {
      id: 2,
      icon: Phone,
      title: 'WhatsApp',
      value: '(11) 99999-9999',
      href: 'https://wa.me/5511999999999',
      color: '#9f6fff',
    },
    {
      id: 3,
      icon: Instagram,
      title: 'Instagram',
      value: '@soma.mktbr',
      href: 'https://instagram.com/soma.mktbr',
      color: '#b27dff',
    },
  ];

  const beneficios = [
    'Estética premium e identidade visual única',
    'Processo testado e otimizado',
    'Acompanhamento profissional constante',
    'Relatórios detalhados de performance',
    'Equipe experiente e dedicada',
    'Publicação em todas as plataformas',
  ];

  const areasAtendimento = [
    { cidade: 'Jundiaí', emoji: '📍' },
    { cidade: 'Campinas', emoji: '📍' },
    { cidade: 'São Paulo', emoji: '📍' },
  ];

  return (
    <div className="container" style={{ 
      minHeight: 'calc(100vh - 200px)', 
      paddingTop: '80px', 
      paddingBottom: '80px' 
    }}>
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '60px' }}
      >
        <div style={{ 
          fontSize: '12px', 
          color: 'var(--muted)', 
          textTransform: 'uppercase', 
          letterSpacing: '1px', 
          marginBottom: '12px' 
        }}>
          FALE CONOSCO
        </div>
        
        <h1 style={{ 
          fontSize: '44px', 
          color: 'var(--purple)', 
          margin: '12px 0 24px' 
        }}>
          Entre em contato
        </h1>
        
        <p style={{ 
          color: 'var(--muted)', 
          fontSize: '18px', 
          maxWidth: '64ch', 
          marginBottom: '0' 
        }}>
          Marque uma reunião estratégica de 20 minutos. Vamos mapear seu objetivo e montar uma proposta personalizada.
        </p>
      </motion.div>

      {/* Main Content */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '40px', 
        marginBottom: '80px' 
      }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Contact Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
            gap: '16px' 
          }}>
            {contactCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: hoveredCard === card.id ? 1.05 : 1,
                    rotateY: hoveredCard === card.id ? 5 : 0,
                  }}
                  transition={{ duration: hoveredCard === card.id ? 0.2 : 0.12, type: 'spring', stiffness: 100 }}
                  onMouseEnter={() => setHoveredCard(card.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{ y: -10, z: 30 }}
                  style={{
                    padding: '28px',
                    borderRadius: '16px',
                    background: hoveredCard === card.id
                      ? `linear-gradient(180deg, ${card.color}15, rgba(255,255,255,0.02))`
                      : 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
                    border: hoveredCard === card.id
                      ? `1px solid ${card.color}50`
                      : '1px solid var(--glass-border)',
                    boxShadow: hoveredCard === card.id
                      ? `0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${card.color}20`
                      : '0 8px 20px rgba(0,0,0,0.3)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    transition: 'background 0.15s ease, border 0.15s ease, box-shadow 0.15s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    transformStyle: 'preserve-3d',
                    position: 'relative',
                  }}
                >
                  {/* Container do ícone COM ANIMAÇÃO DA HOME/PROCESSO/PORTFOLIO/SERVICOS */}
                  <motion.div
                    onHoverStart={() => setHoveredIcon(card.id)}
                    onHoverEnd={() => setHoveredIcon(null)}
                    animate={{ 
                      rotate: hoveredIcon === card.id ? 360 : 0,
                      scale: hoveredIcon === card.id ? 1.1 : 1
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
                      background: hoveredCard === card.id
                        ? `linear-gradient(135deg, ${card.color}ff, ${card.color}cc)`
                        : `linear-gradient(135deg, ${card.color}, ${card.color}dd)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                      boxShadow: hoveredCard === card.id
                        ? `0 12px 32px ${card.color}60, 0 0 20px ${card.color}40`
                        : `0 8px 24px ${card.color}30`,
                      transformStyle: 'preserve-3d',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                  >
                    {/* Efeito de brilho atrás do ícone (da Processo) */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '12px',
                      background: `radial-gradient(circle at center, ${card.color}60 0%, transparent 70%)`,
                      filter: 'blur(8px)',
                      opacity: hoveredCard === card.id ? 0.8 : 0.3,
                      transition: 'opacity 0.3s ease',
                      zIndex: 1,
                    }} />
                    
                    {/* Ícone com efeito de levitação (da Processo) */}
                    <motion.div
                      animate={{
                        y: hoveredCard === card.id ? [-2, 2, -2] : 0,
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
                          filter: hoveredCard === card.id ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                          transition: 'filter 0.3s ease'
                        }}
                      />
                    </motion.div>
                    
                    {/* Efeito de partículas no hover (da Processo) */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '12px',
                      background: `radial-gradient(circle at 50% 50%, transparent 30%, ${card.color}20 70%)`,
                      opacity: hoveredCard === card.id ? 1 : 0,
                      transition: 'opacity 0.3s ease',
                      zIndex: 0,
                    }} />
                  </motion.div>

                  <h4 style={{ 
                    margin: '0 0 4px', 
                    fontSize: '16px', 
                    color: 'var(--white)' 
                  }}>
                    {card.title}
                  </h4>
                  <p style={{ 
                    margin: 0, 
                    color: 'var(--muted)', 
                    fontSize: '14px', 
                    lineHeight: 1.5 
                  }}>
                    {card.value}
                  </p>
                </motion.a>
              );
            })}
          </div>

          {/* Benefits Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid rgba(140,82,255,0.2)',
              background: 'linear-gradient(180deg, rgba(140,82,255,0.06), rgba(255,255,255,0.01))',
              position: 'relative',
              overflow: 'hidden',
              flex: 1,
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                marginBottom: '20px' 
              }}>
                {/* CheckCircle icon COM ANIMAÇÃO PADRÃO */}
                <motion.div
                  onHoverStart={() => setHoveredIcon(-1)}
                  onHoverEnd={() => setHoveredIcon(null)}
                  animate={{ 
                    rotate: hoveredIcon === -1 ? 360 : 0,
                    scale: hoveredIcon === -1 ? 1.1 : 1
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
                    background: `linear-gradient(135deg, #8c52ff, #8c52ffdd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: `0 8px 24px #8c52ff40`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Efeito de brilho */}
                  <div style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '8px',
                    background: `radial-gradient(circle at center, #8c52ff60 0%, transparent 70%)`,
                    filter: 'blur(8px)',
                    opacity: hoveredIcon === -1 ? 0.8 : 0.3,
                    transition: 'opacity 0.3s ease',
                    zIndex: 1,
                  }} />
                  
                  <motion.div
                    animate={{
                      y: hoveredIcon === -1 ? [-2, 2, -2] : 0,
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
                    }}
                  >
                    <CheckCircle size={20} color="#0b0612" strokeWidth={2.5} />
                  </motion.div>
                </motion.div>
                
                <h3 style={{ 
                  margin: 0, 
                  fontSize: '20px', 
                  color: 'var(--white)' 
                }}>
                  Por que escolher a SOMA?
                </h3>
              </div>
              
              <ul style={{ 
                color: 'var(--muted)', 
                fontSize: '14px', 
                lineHeight: 1.8, 
                margin: 0, 
                paddingLeft: '20px' 
              }}>
                {beneficios.map((beneficio, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    style={{ marginBottom: '8px' }}
                  >
                    {beneficio}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Areas Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              padding: '32px',
              borderRadius: '16px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              marginBottom: '20px' 
            }}>
              {/* MapPin icon COM ANIMAÇÃO PADRÃO */}
              <motion.div
                onHoverStart={() => setHoveredIcon(-2)}
                onHoverEnd={() => setHoveredIcon(null)}
                animate={{ 
                  rotate: hoveredIcon === -2 ? 360 : 0,
                  scale: hoveredIcon === -2 ? 1.1 : 1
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
                  background: `linear-gradient(135deg, #9f6fff, #9f6fffdd)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: `0 8px 24px #9f6fff40`,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Efeito de brilho */}
                <div style={{
                  position: 'absolute',
                  inset: '0',
                  borderRadius: '8px',
                  background: `radial-gradient(circle at center, #9f6fff60 0%, transparent 70%)`,
                  filter: 'blur(8px)',
                  opacity: hoveredIcon === -2 ? 0.8 : 0.3,
                  transition: 'opacity 0.3s ease',
                  zIndex: 1,
                }} />
                
                <motion.div
                  animate={{
                    y: hoveredIcon === -2 ? [-2, 2, -2] : 0,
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
                  }}
                >
                  <MapPin size={20} color="#0b0612" strokeWidth={2.5} />
                </motion.div>
              </motion.div>
              
              <h3 style={{ 
                margin: 0, 
                fontSize: '20px', 
                color: 'var(--white)' 
              }}>
                Áreas de atendimento
              </h3>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              {areasAtendimento.map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    marginBottom: '16px' 
                  }}
                >
                  <span style={{ fontSize: '18px' }}>{area.emoji}</span>
                  <span style={{ 
                    color: 'var(--white)', 
                    fontSize: '16px' 
                  }}>
                    {area.cidade}
                  </span>
                </motion.div>
              ))}
            </div>
            
            <div style={{ 
              borderTop: '1px solid var(--glass-border)', 
              paddingTop: '16px', 
              marginTop: '16px' 
            }}>
              <p style={{ 
                color: 'var(--muted)', 
                fontSize: '13px', 
                margin: 0, 
                lineHeight: 1.5 
              }}>
                *Gravações em outras localidades sob consulta
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
          style={{
            padding: '40px',
            borderRadius: '20px',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            backdropFilter: 'blur(10px)',
            height: 'fit-content',
          }}
        >
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '32px' 
          }}>
            {/* MessageSquare icon COM ANIMAÇÃO PADRÃO */}
            <motion.div
              onHoverStart={() => setHoveredIcon(-3)}
              onHoverEnd={() => setHoveredIcon(null)}
              animate={{ 
                rotate: hoveredIcon === -3 ? 360 : 0,
                scale: hoveredIcon === -3 ? 1.1 : 1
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
                background: `linear-gradient(135deg, #b27dff, #b27dffdd)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: `0 8px 24px #b27dff40`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Efeito de brilho */}
              <div style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '10px',
                background: `radial-gradient(circle at center, #b27dff60 0%, transparent 70%)`,
                filter: 'blur(8px)',
                opacity: hoveredIcon === -3 ? 0.8 : 0.3,
                transition: 'opacity 0.3s ease',
                zIndex: 1,
              }} />
              
              <motion.div
                animate={{
                  y: hoveredIcon === -3 ? [-2, 2, -2] : 0,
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
                }}
              >
                <MessageSquare size={24} color="#0b0612" strokeWidth={2.5} />
              </motion.div>
            </motion.div>
            
            <h3 style={{ 
              margin: 0, 
              fontSize: '24px', 
              color: 'var(--white)' 
            }}>
              Solicite uma proposta
            </h3>
          </div>
          
          <div style={{ marginBottom: '32px' }}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontSize: '14px', 
                color: 'var(--muted)' 
              }}>
                Nome completo
              </label>
              <input 
                type="text" 
                required 
                placeholder="Seu nome completo"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--white)',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontSize: '14px', 
                color: 'var(--muted)' 
              }}>
                E-mail ou WhatsApp
              </label>
              <input 
                type="text" 
                required 
                placeholder="email@dominio.com • (11) 9xxxx-xxxx"
                value={formData.contato}
                onChange={(e) => setFormData({ ...formData, contato: e.target.value })}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--white)',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontSize: '14px', 
                color: 'var(--muted)' 
              }}>
                Interesse
              </label>
              <select 
                value={formData.interesse}
                onChange={(e) => setFormData({ ...formData, interesse: e.target.value })}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--white)',
                  fontSize: '15px',
                  appearance: 'none',
                  cursor: 'pointer',
                }}
              >
                <option>Pacote Essencial</option>
                <option>Pacote Editoria PRO</option>
                <option>Pacote Podcast</option>
                <option>Pacote Podcast PRO</option>
                <option>Outro / Consultoria</option>
              </select>
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontSize: '14px', 
                color: 'var(--muted)' 
              }}>
                Mensagem (opcional)
              </label>
              <textarea 
                placeholder="Conte um pouco sobre seu projeto, objetivos e prazos..."
                rows={4}
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--white)',
                  fontSize: '15px',
                  resize: 'vertical',
                  minHeight: '140px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          <motion.button 
            type="submit" 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              width: '100%',
              padding: '18px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--purple), var(--purple-2))',
              border: 'none',
              color: '#0b0612',
              fontSize: '16px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'all 0.2s ease',
              boxShadow: '0 8px 24px rgba(140,82,255,0.3)',
            }}
          >
            {/* Send icon COM ANIMAÇÃO PADRÃO */}
            <motion.div
              animate={{ 
                rotate: 0,
                scale: 1
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Send size={18} />
            </motion.div>
            Enviar mensagem
          </motion.button>
          
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <a 
              href="mailto:contato@soma.mktbr" 
              style={{ 
                fontSize: '14px', 
                color: 'var(--muted)', 
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--purple)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}
            >
              Ou envie diretamente por e-mail
            </a>
          </div>
        </motion.form>
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{
          padding: '48px',
          borderRadius: '20px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(135deg, rgba(140,82,255,0.08), rgba(167,123,255,0.04))',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <h3 style={{ 
          fontSize: '28px', 
          color: 'var(--white)', 
          margin: '0 0 16px',
          position: 'relative',
          zIndex: 1
        }}>
          Perguntas frequentes?
        </h3>
        <p style={{ 
          fontSize: '16px', 
          color: 'var(--muted)', 
          marginBottom: '24px', 
          maxWidth: '600px', 
          margin: '0 auto 24px',
          position: 'relative',
          zIndex: 1
        }}>
          Entre em contato e esclareça todas as suas dúvidas. Nossa equipe está pronta para ajudar você a escolher a melhor solução.
        </p>
        <Link to="/processo" style={{ position: 'relative', zIndex: 1 }}>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{ 
              background: 'rgba(255,255,255,0.04)', 
              border: '1px solid rgba(255,255,255,0.1)', 
              padding: '14px 32px', 
              cursor: 'pointer',
              borderRadius: '12px',
              color: 'var(--white)',
              fontSize: '15px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            Conheça nosso processo
            <ArrowRight size={16} />
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}