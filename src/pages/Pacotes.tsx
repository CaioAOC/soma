import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Mic,
  Zap,
  Bot,
  Globe,
  CheckCircle, 
  BarChart3, 
  Shield,
  Users,
  MessageSquare,
  Calendar,
  Target,
  Cpu,
  FileText,
  Video,
  Headphones,
  Settings,
  Smartphone,
  Layout,
  Code,
  Workflow
} from 'lucide-react';

export function Pacotes() {
  const [hoveredPkg, setHoveredPkg] = useState<number | null>(null);
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);
  const [rotatingBenefitIcon, setRotatingBenefitIcon] = useState<number | null>(null);

  // PACOTES EXISTENTES - 3 linhas de 2 pacotes
  const packages = [
    // Primeira linha - 2 pacotes
    {
      id: 1,
      icon: Sparkles,
      title: 'Editoria Essencial',
      subtitle: 'Conteúdo Editorial Mensal',
      price: 'R$ 8.500',
      priceSuffix: '/mês',
      description: 'Ideal para começar sua presença digital com conteúdo consistente e profissional. Foco em criação de conteúdo visual estratégico.',
      color: '#8c52ff',
      popular: false,
      items: [
        '8 vídeos curtos verticais otimizados',
        '8 carrosséis com copy estratégica',
        '4 posts estáticos (propaganda ou conteúdo)',
        'Call de briefing inicial e quinzenal',
        'Relatórios semanais de performance',
        'Planejamento de conteúdo trimestral',
        'Identidade visual consistente',
        'Otimização para algoritmos',
      ],
      features: [
        { icon: Video, text: 'Vídeos em formato vertical' },
        { icon: FileText, text: 'Roteiros profissionais' },
        { icon: Calendar, text: 'Calendário editorial' },
      ]
    },
    {
      id: 2,
      icon: TrendingUp,
      title: 'Editoria PRO',
      subtitle: 'Conteúdo + Performance Avançada',
      price: 'R$ 12.500',
      priceSuffix: '/mês',
      description: 'Solução completa com análise avançada, automação e otimização de resultados. Ideal para negócios que querem escalar.',
      color: '#a77bff',
      popular: true,
      items: [
        '12 vídeos curtos verticais premium',
        '12 carrosséis com storytelling avançado',
        '4 estáticos com designs exclusivos',
        'Calls estratégicas semanais',
        'Relatórios detalhados com insights',
        'Análise SWOT e tráfego pago',
        'Projeções de vendas e alcance',
        'Otimização contínua de campanhas',
        'Gestão de community building',
        'Estratégias de crescimento mensal',
      ],
      features: [
        { icon: BarChart3, text: 'Análise de performance' },
        { icon: Target, text: 'Estratégias de conversão' },
        { icon: Users, text: 'Gestão de comunidade' },
      ]
    },
    // Segunda linha - 2 pacotes
    {
      id: 3,
      icon: Mic,
      title: 'Podcast',
      subtitle: 'Produção Básica',
      price: 'R$ 7.000',
      priceSuffix: '/mês',
      description: 'Transforme suas ideias em episódios profissionais com gravação, edição e distribuição completa.',
      color: '#8c52ff',
      popular: false,
      items: [
        '1 diária de gravação com equipamento premium',
        'Gravação para até 4 participantes',
        '4 episódios mensais (1 por semana)',
        'Aproximadamente 60 cortes otimizados',
        'Edição profissional de áudio e vídeo',
        'Postagem em todas as plataformas',
        'Títulos e descrições otimizadas',
        'Calendário de postagens estratégico',
        'Relatório mensal de performance',
        'Hashtags e SEO para podcasts',
      ],
      features: [
        { icon: Headphones, text: 'Áudio de alta qualidade' },
        { icon: Calendar, text: '4 episódios mensais' },
        { icon: Video, text: 'Cortes para redes sociais' },
      ]
    },
    {
      id: 4,
      icon: Zap,
      title: 'Podcast PRO',
      subtitle: 'Produção Avançada',
      price: 'R$ 10.000',
      priceSuffix: '/mês',
      description: 'Escale sua produção de podcast com mais gravações, conteúdo adicional e estratégias avançadas.',
      color: '#b27dff',
      popular: false,
      items: [
        '2 diárias de gravação por mês',
        '8 episódios (4 por gravação)',
        'Aproximadamente 40 cortes estratégicos',
        'Edição premium com identidade sonora',
        'Otimização avançada para SEO',
        'Análise detalhada de audiência',
        'Distribuição multiplataforma avançada',
        'Relatórios de crescimento',
        'Estratégias de monetização',
        'Parcerias e guest appearances',
      ],
      features: [
        { icon: Zap, text: 'Produção acelerada' },
        { icon: BarChart3, text: 'Analytics avançado' },
        { icon: Users, text: 'Estratégia de crescimento' },
      ]
    },
    // Terceira linha - 2 pacotes
    {
      id: 5,
      icon: Globe,
      title: 'Site Premium',
      subtitle: 'Presença Digital Completa',
      price: 'A partir de',
      priceMain: 'R$ 5.000',
      priceSuffix: '/projeto',
      description: 'Sites estratégicos que não apenas impressionam, mas convertem visitantes em clientes e fortalecem sua marca.',
      color: '#9f6fff',
      popular: false,
      items: [
        'Diagnóstico e imersão estratégica completa',
        'Arquitetura da informação otimizada',
        'UX/UI design personalizado e moderno',
        'Desenvolvimento responsivo (mobile first)',
        'Otimização para SEO e velocidade',
        'Integração com redes sociais e CRM',
        'Testes de usabilidade A/B',
        'Orientação pós-entrega completa',
        'Estrutura preparada para escalabilidade',
        'Suporte técnico por 30 dias',
      ],
      features: [
        { icon: Layout, text: 'Design responsivo' },
        { icon: Code, text: 'Código otimizado' },
        { icon: Smartphone, text: 'Mobile first' },
      ]
    },
    {
      id: 6,
      icon: Bot,
      title: 'Automações',
      subtitle: 'Sistemas Inteligentes',
      price: 'A partir de',
      priceMain: 'R$ 5.000',
      priceSuffix: '/projeto',
      description: 'Automações inteligentes e sistemas sob medida para eliminar tarefas repetitivas e escalar seu negócio.',
      color: '#a77bff',
      popular: false,
      items: [
        'Diagnóstico estratégico completo do negócio',
        'Chatbots inteligentes (Instagram, WhatsApp, Web)',
        'Sistemas personalizados internos',
        'Integração entre todas as plataformas',
        'Automação de processos operacionais',
        'Acompanhamento e otimização contínua',
        'Testes e validação rigorosa',
        'Entrega completamente documentada',
        'Treinamento da equipe',
        'Suporte pós-implementação',
      ],
      features: [
        { icon: Bot, text: 'Chatbots inteligentes' },
        { icon: Workflow, text: 'Fluxos automatizados' },
        { icon: Settings, text: 'Sistemas customizados' },
      ]
    },
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: 'Acompanhamento profissional',
      description: 'Suporte constante para otimizar seus resultados',
      color: '#8c52ff',
    },
    {
      icon: BarChart3,
      title: 'Relatórios detalhados',
      description: 'Métricas claras e análises de performance',
      color: '#9f6fff',
    },
    {
      icon: Sparkles,
      title: 'Estética premium',
      description: 'Identidade visual única em todos os conteúdos',
      color: '#b27dff',
    },
  ];

  return (
    <div className="container packages" style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '80px', paddingBottom: '80px' }}>
      
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.05 }}
        style={{ textAlign: 'center', marginBottom: '48px' }}
      >
        <div className="kicker" style={{ fontSize: '12px' }}>NOSSOS PACOTES</div>
        <h1 style={{ fontSize: '44px', color: 'var(--white)', margin: '12px 0 24px' }}>Escolha o pacote ideal</h1>
        <p style={{ color: 'var(--muted)', fontSize: '18px', maxWidth: '64ch', margin: '0 auto 48px' }}>
          Soluções completas para diferentes necessidades. Todos os pacotes incluem acompanhamento profissional e relatórios de performance.
        </p>
      </motion.div>

      {/* Packages Grid - 3 LINHAS DE 2 PACOTES CADA com ESPAÇAMENTO REDUZIDO PELA METADE */}
      <div style={{ position: 'relative', marginBottom: '64px', perspective: '1000px' }}>
        
        {/* Primeira linha - 2 pacotes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '30px' }}>
          {packages.slice(0, 2).map((pkg, index) => (
            <PackageCard 
              key={pkg.id}
              pkg={pkg}
              index={index}
              hoveredPkg={hoveredPkg}
              setHoveredPkg={setHoveredPkg}
            />
          ))}
        </div>

        {/* Segunda linha - 2 pacotes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '30px' }}>
          {packages.slice(2, 4).map((pkg, index) => (
            <PackageCard 
              key={pkg.id}
              pkg={pkg}
              index={index + 2}
              hoveredPkg={hoveredPkg}
              setHoveredPkg={setHoveredPkg}
            />
          ))}
        </div>

        {/* Terceira linha - 2 pacotes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
          {packages.slice(4, 6).map((pkg, index) => (
            <PackageCard 
              key={pkg.id}
              pkg={pkg}
              index={index + 4}
              hoveredPkg={hoveredPkg}
              setHoveredPkg={setHoveredPkg}
            />
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.05 }}
        style={{
          padding: '40px',
          borderRadius: '12px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(180deg, rgba(140,82,255,0.06), rgba(255,255,255,0.01))',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '60px',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ color: 'var(--purple)', margin: '0 0 16px', fontSize: '28px' }}>
            O que todos os pacotes incluem
          </h3>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '24px', 
            marginBottom: '32px' 
          }}>
            {benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon;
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
                    duration: 0.05
                  }}
                  onHoverStart={() => setHoveredBenefit(index)}
                  onHoverEnd={() => setHoveredBenefit(null)}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    transition: { duration: 0.05 }
                  }}
                  style={{
                    padding: '24px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--glass-border)',
                    cursor: 'pointer',
                    transition: 'all 0.05s ease',
                  }}
                >
                  {/* Ícone com animação DE GIRO */}
                  <motion.div
                    onHoverStart={() => setRotatingBenefitIcon(index)}
                    onHoverEnd={() => setRotatingBenefitIcon(null)}
                    animate={{ 
                      rotate: rotatingBenefitIcon === index ? 360 : 0,
                      scale: rotatingBenefitIcon === index ? 1.1 : 1
                    }}
                    transition={{
                      rotate: {
                        duration: 0.8,
                        ease: "easeInOut"
                      },
                      scale: {
                        duration: 0.05,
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
                      marginBottom: '12px',
                      boxShadow: hoveredBenefit === index
                        ? `0 12px 32px ${benefit.color}60, 0 0 20px ${benefit.color}40`
                        : `0 8px 24px ${benefit.color}40`,
                      transformStyle: 'preserve-3d',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                  >
                    {/* Efeito de brilho atrás do ícone */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '10px',
                      background: `radial-gradient(circle at center, ${benefit.color}60 0%, transparent 70%)`,
                      filter: 'blur(8px)',
                      opacity: hoveredBenefit === index ? 0.8 : 0.3,
                      transition: 'opacity 0.05s ease',
                      zIndex: 1,
                    }} />
                    
                    {/* Ícone com efeito de levitação */}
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
                      <BenefitIcon 
                        size={24} 
                        color="#0b0612" 
                        strokeWidth={2.5}
                        style={{
                          filter: hoveredBenefit === index ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
                          transition: 'filter 0.05s ease'
                        }}
                      />
                    </motion.div>
                    
                    {/* Efeito de partículas no hover */}
                    <div style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '10px',
                      background: `radial-gradient(circle at 50% 50%, transparent 30%, ${benefit.color}20 70%)`,
                      opacity: hoveredBenefit === index ? 1 : 0,
                      transition: 'opacity 0.05s ease',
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

      {/* Custom Package CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.05 }}
        style={{
          padding: '48px',
          borderRadius: '16px',
          border: '1px solid rgba(140,82,255,0.2)',
          background: 'linear-gradient(180deg, rgba(140,82,255,0.08), rgba(255,255,255,0.01))',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <h3 style={{ fontSize: '32px', color: 'var(--white)', margin: '0 0 12px' }}>
          Precisa de algo personalizado?
        </h3>
        <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
          Podemos criar um pacote sob medida para o seu projeto. Entre em contato e vamos conversar sobre suas necessidades específicas.
        </p>
        <Link to="/contato">
          <motion.button 
            className="cta-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.05 }}
            style={{ fontSize: '14px', padding: '12px 24px' }}
          >
            Solicitar proposta personalizada
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

// Componente de Card de Pacote (reutilizável) - VERSÃO SIMPLIFICADA
function PackageCard({ pkg, index, hoveredPkg, setHoveredPkg }) {
  const Icon = pkg.icon;
  const [isIconHovered, setIsIconHovered] = useState(false);
  
  return (
    <motion.div
      key={pkg.id}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: hoveredPkg === pkg.id ? 1.03 : 1,
        rotateY: hoveredPkg === pkg.id ? 5 : 0,
      }}
      transition={{ 
        duration: 0.05,
        type: 'spring', 
        stiffness: 100,
        damping: 15
      }}
      onHoverStart={() => setHoveredPkg(pkg.id)}
      onHoverEnd={() => setHoveredPkg(null)}
      whileHover={{ 
        y: -6,
        z: 20,
        transition: { duration: 0.05 }
      }}
      style={{
        position: 'relative',
        padding: '32px',
        borderRadius: '16px',
        background: hoveredPkg === pkg.id
          ? `linear-gradient(180deg, ${pkg.color}15, rgba(255,255,255,0.02))`
          : 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
        border: hoveredPkg === pkg.id
          ? `1px solid ${pkg.color}50`
          : '1px solid var(--glass-border)',
        boxShadow: hoveredPkg === pkg.id
          ? `0 24px 60px rgba(0,0,0,0.6), 0 0 40px ${pkg.color}20`
          : '0 8px 30px rgba(0,0,0,0.4)',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        transition: 'background 0.05s ease, border 0.05s ease, box-shadow 0.05s ease, transform 0.05s ease',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        zIndex: hoveredPkg === pkg.id ? 10 : 1,
      }}
    >
      {pkg.popular && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.05 }}
          style={{
            position: 'absolute',
            top: '-18px',
            right: '20px',
            background: 'linear-gradient(135deg, var(--purple), var(--purple-2))',
            color: '#0b0612',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '11px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            boxShadow: '0 6px 20px rgba(140,82,255,0.4), 0 0 10px rgba(140,82,255,0.2)',
            zIndex: 100,
            whiteSpace: 'nowrap',
          }}
        >
          ⭐ MAIS POPULAR
        </motion.div>
      )}

      {/* Container do ícone COM ANIMAÇÃO DE GIRO - usando estado local simplificado */}
      <motion.div
        onMouseEnter={() => setIsIconHovered(true)}
        onMouseLeave={() => setIsIconHovered(false)}
        animate={{ 
          rotate: isIconHovered ? 360 : 0,
          scale: isIconHovered ? 1.1 : 1
        }}
        transition={{
          rotate: {
            duration: 0.8,
            ease: "easeInOut"
          },
          scale: {
            duration: 0.05,
            ease: "easeInOut"
          }
        }}
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '12px',
          background: hoveredPkg === pkg.id
            ? `linear-gradient(135deg, ${pkg.color}ff, ${pkg.color}cc)`
            : `linear-gradient(135deg, ${pkg.color}, ${pkg.color}dd)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          boxShadow: hoveredPkg === pkg.id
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
          opacity: hoveredPkg === pkg.id ? 0.8 : 0.3,
          transition: 'opacity 0.05s ease',
          zIndex: 1,
        }} />
        
        {/* Ícone com efeito de levitação */}
        <motion.div
          animate={{
            y: hoveredPkg === pkg.id ? [-2, 2, -2] : 0,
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
            style={{
              filter: hoveredPkg === pkg.id ? 'drop-shadow(0 0 4px rgba(255,255,255,0.3))' : 'none',
              transition: 'filter 0.05s ease'
            }}
          />
        </motion.div>
        
        {/* Efeito de partículas no hover */}
        <div style={{
          position: 'absolute',
          inset: '0',
          borderRadius: '12px',
          background: `radial-gradient(circle at 50% 50%, transparent 30%, ${pkg.color}20 70%)`,
          opacity: hoveredPkg === pkg.id ? 1 : 0,
          transition: 'opacity 0.05s ease',
          zIndex: 0,
        }} />
      </motion.div>

      {/* Package Info */}
      <div style={{ marginBottom: '12px', flexShrink: 0 }}>
        <h3 style={{ 
          fontSize: '24px',
          margin: '0 0 4px', 
          color: 'var(--white)',
          lineHeight: '1.2'
        }}>
          {pkg.title}
        </h3>
        <p style={{ 
          fontSize: '14px', 
          color: pkg.popular ? `${pkg.color}dd` : 'var(--muted)', 
          margin: '0 0 8px', 
          textTransform: 'uppercase', 
          letterSpacing: '0.5px',
          fontWeight: pkg.popular ? 600 : 400
        }}>
          {pkg.subtitle}
        </p>
        <div style={{ 
          fontSize: '32px',
          fontWeight: 900, 
          background: `linear-gradient(135deg, ${pkg.color}, ${pkg.color}dd)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px',
          lineHeight: '1'
        }}>
          {pkg.price === 'A partir de' ? (
            <>
              <span style={{ fontSize: '16px', fontWeight: 400 }}>A partir de </span>
              {pkg.priceMain}
            </>
          ) : (
            pkg.price
          )}
          <span style={{ fontSize: '16px', fontWeight: 400, color: 'var(--muted)' }}>
            {pkg.priceSuffix}
          </span>
        </div>
      </div>

      <p style={{ 
        fontSize: '15px', 
        color: 'var(--muted)', 
        lineHeight: 1.5, 
        marginBottom: '16px',
        flexGrow: 1
      }}>
        {pkg.description}
      </p>

      {/* Features Highlights */}
      {pkg.features && (
        <div style={{ 
          display: 'flex', 
          gap: '12px', 
          marginBottom: '16px',
          flexWrap: 'wrap' 
        }}>
          {pkg.features.map((feature, i) => {
            const FeatureIcon = feature.icon;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <FeatureIcon size={12} color={pkg.color} />
                <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{feature.text}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Features List - TODOS OS ITENS VISÍVEIS */}
      <div style={{ marginBottom: '20px', flexShrink: 0 }}>
        {pkg.items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.05 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '8px',
              fontSize: '14px',
              color: 'var(--white)',
            }}
          >
            <div
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: pkg.color,
                boxShadow: `0 0 8px ${pkg.color}`,
                flexShrink: 0,
              }}
            />
            <span style={{ flex: 1, fontSize: '13px', lineHeight: 1.4 }}>{item}</span>
          </motion.div>
        ))}
      </div>

      {/* CTA Button */}
      <div style={{ flexShrink: 0, marginTop: 'auto' }}>
        <Link to="/contato">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.05 }}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
              color: 'var(--white)',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
              transition: 'all 0.05s ease',
            }}
          >
            Contratar
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}