# IMPLANTAÇÃO: Landing Page Emporium Pizzas

**Objetivo:** Alta conversão para WhatsApp (Delivery & Rodízio).
**Identidade:** Moderno, Azul e Branco, Tipografia Elegante.
**Diferencial:** Massa fina, Sabores Exóticos (Pizza de Sorvete), Rodízio.

## 1. Visão Geral

Desenvolver uma landing page de alta performance (Next.js + Tailwind) focada em conversão rápida. O design fugirá do tradicional (vermelho/verde) para um visual mais sofisticado e limpo (Azul/Branco), transmitindo higiene, modernidade e qualidade premium.

## 2. Tecnologias

- **Frontend:** Next.js (App Router)
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Animações:** Framer Motion (para cards e botões)
- **Deploy:** Vercel

## 3. Estrutura de Arquivos

```
app/
  layout.tsx       # Configuração global de fontes e metadados
  page.tsx         # Landing Page única (Scroll suave)
  globals.css      # Variáveis de cores (Azul/Branco) e reset
components/
  Header.tsx       # Logo + Botão "Pedir Agora" (Sticky)
  Hero.tsx         # Manchete impactante + CTA WhatsApp pulsante
  MenuSection.tsx  # Destaque para "Pizza de Sorvete" e Massa Fina
  RodizioInfo.tsx  # Preços e diferenciais do rodízio
  Testimonials.tsx # Prova social (Nota 4.0 Google)
  Footer.tsx       # Mapa (Jardim Maria Helena), Horários, Links
lib/
  utils.ts         # Utilitários (cn, formatadores)
public/
  images/          # Placeholders de alta qualidade
```

## 4. Plano de Tarefas (Task Breakdown)

### Fase 1: Configuração e Design System

- [ ] **[SETUP]** Inicializar Next.js + Tailwind CSS.
- [ ] **[DESIGN]** Definir paleta de cores no `tailwind.config.ts`:
  - `brand-blue`: #1e3a8a (exemplo)
  - `brand-light`: #eff6ff
  - `accent`: #3b82f6 (para botões)
- [ ] **[ASSETS]** Selecionar fontes elegantes (ex: _Outfit_ ou _Lato_).

### Fase 2: Desenvolvimento dos Componentes

- [ ] **[FEAT]** **Hero Section:** Criar seção principal com imagem de fundo (pizza gourmet), manchete "A Melhor Pizza de Massa Fina de Guarulhos" e botão CTA para WhatsApp.
- [ ] **[FEAT]** **Menu Destaque:** Grid responsivo mostrando 3-4 sabores (incluindo a de Sorvete) com nomes e descrições curtas.
- [ ] **[FEAT]** **Info Rodízio:** Card informativo sobre o funcionamento e valores do rodízio.
- [ ] **[FEAT]** **Prova Social:** Seção de depoimentos estáticos simulando reviews do Google (Nota 4.0).
- [ ] **[FEAT]** **Footer & Localização:** Mapa estático ou link para Google Maps, endereço completo e horário.

### Fase 3: Otimização e SEO

- [ ] **[SEO]** Configurar Metadata (titulo, descrição) para "Pizzaria em Guarulhos".
- [ ] **[PERF]** Otimizar carregamento de imagens (Next/Image).
- [ ] **[UX]** Adicionar micro-interações (hover nos botões, scroll suave).

## 5. Critérios de Aceite (Verificação)

- [ ] **Mobile First:** O site deve ser perfeito em mobile.
- **Botão WhatsApp:** Todos os CTAs devem abrir a API do WhatsApp `wa.me/number?text=...`.
- Score Lighthouse > 90.
