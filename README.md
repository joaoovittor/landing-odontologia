# 🦷 SorrisoPremium - Odontologia & Estética

Landing page de alta conversão desenvolvida para clínicas odontológicas e de estética facial. O projeto foi construído com foco em performance, experiência do usuário (UX) e direcionamento rápido para agendamento via WhatsApp.

🔗 **[Acesse o projeto online aqui](https://joaoovittor.github.io/landing-odontologia/)**

---

## 🎯 Objetivo do Projeto

Este modelo faz parte do meu portfólio de desenvolvimento Front-End freelancer. Ele foi pensado para resolver o principal problema de clínicas locais: **transformar visitantes em pacientes agendados** através de uma navegação clara, prova social e botões de ação estratégicos.

## ✨ Funcionalidades e Seções

- **Header Sticky e Responsivo:** Navegação rápida entre as seções, botão de destaque para agendamento e sombra ao rolar a página.
- **Hero Section de Impacto:** Chamada principal persuasiva acompanhada de botão direto para o WhatsApp.
- **Catálogo de Tratamentos:** Grid moderno apresentando os 4 carros-chefes da clínica (Odontologia Estética, Implantes, Ortodontia e Harmonização Facial).
- **Localização e Horários:** Endereço da clínica, horário de atendimento e link para o Google Maps.
- **Prova Social Demonstrativa:** Avaliações e nomes de exemplo; substitua-os por depoimentos autorizados antes de publicar o site.
- **FAQ Interativo:** Perguntas frequentes em um acordeão que mantém uma resposta aberta por vez.
- **Animações de entrada:** Seções aparecem suavemente ao entrar na tela, respeitando a preferência por movimento reduzido.
- **Helpers de interface:** Ano atual automático no rodapé e estado visual do header ao rolar a página.
- **Imagens otimizadas:** Variantes responsivas em WebP com fallback para os arquivos originais e ícones SVG locais.
- **Conversão Contínua:** Botão flutuante do WhatsApp sempre acessível no canto inferior direito.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica e otimizada para SEO local.
- **CSS3:** Estilização pura utilizando variáveis (`:root`), Flexbox, CSS Grid e abordagem **Mobile First**.
- **CleanCSS:** Consolida e minifica os arquivos CSS em uma única folha para produção.
- **JavaScript (Vanilla):** Módulos para menu mobile, FAQ, animações e helpers de interface.

## 🎨 Identidade Visual

- **Branco Puro:** `#FFFFFF` (Fundo principal e clareza)
- **Verde-Petróleo:** `#0F766E` (Autoridade, saúde e confiança)
- **Azul-Marinho Escuro:** `#0F172A` (Contraste e sofisticação)
- **Verde WhatsApp:** `#15803D` (Ação e conversão rápida com contraste acessível)

## Créditos dos Ícones

- **Harmonização Facial:** ícone por [Park Mi Kyoung](https://www.flaticon.com/authors/park-mi-kyoung), via [Flaticon](https://www.flaticon.com/).
- **Ortodontia:** ícone por [Maan Icons](https://www.flaticon.com/authors/maan-icons), via [Flaticon](https://www.flaticon.com/).
- **Implantes Dentários:** ícone por [Magnific](https://www.flaticon.com/authors/magnific), via [Flaticon](https://www.flaticon.com/).

## 🚀 Como rodar o projeto localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/joaoovittor/landing-odontologia
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd landing-odontologia
   ```
3. Inicie um servidor local na pasta do projeto (por exemplo, com a extensão **Live Server** no VS Code ou `python -m http.server 8000`).
4. Abra a URL informada pelo servidor. Com o comando Python acima, acesse `http://localhost:8000`. Como o projeto usa módulos JavaScript, não abra o `index.html` diretamente via `file://`.

## 🧰 Build do CSS

Os estilos-fonte ficam separados e são reunidos por `css/main.css`. Para regenerar a folha minificada depois de editar os estilos:

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run build:css
```

O HTML carrega `css/site.min.css`, gerado pelo comando acima.

---

Desenvolvido por **[João Vitor]** — _Desenvolvedor Front-End Freelancer_  
[LinkedIn](https://www.linkedin.com/in/joaoovittor/) | [WhatsApp](https://wa.me/5531984519234)
