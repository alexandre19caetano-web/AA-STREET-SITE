const STORE_MBWAY_PHONE = "+351 932 297 991";
const STORE_PAYOUT_IBAN = "PT50356000019001882776264";

const state = {
  lang: localStorage.getItem("aaLang") || "pt",
  cart: JSON.parse(localStorage.getItem("aaCart") || "[]"),
  promo: null,
  agent: "order"
};

const t = {
  pt: {
    navHome: "Início", navCatalog: "Catálogo", navAbout: "Sobre Nós", navTerms: "Termos e Condições", navContacts: "Contactos",
    cart: "Carrinho", heroText: "Streetwear com identidade, atitude e presença. Primeiro drop focado em peças oversized com energia urbana.",
    shopDrop: "Ver coleção", featuredTitle: "Camisolas em destaque", seeAll: "Ver todas", shortTarget: "Visual técnico, preto pesado e detalhe vermelho.",
    shortGame: "Gráfico brutal com energia de court vintage.", shortHustle: "Grafismo graffiti para presença diária.",
    agentsTitle: "Agentes para comprar melhor", agentsText: "Apoio instantâneo para estado da encomenda, sugestões de estilo urbano e escolha do tamanho certo.",
    orderAgent: "Estado da encomenda", stylistAgent: "Personal stylist", sizeAgent: "Guia de tamanho", footerText: "Recebe alertas dos próximos lançamentos de hoodies e calças.",
    newsletter: "Newsletter", subscribe: "Subscrever", catalogTitle: "Galeria de produtos", catalogIntro: "Peças iguais agrupadas por cor, com fotos grandes, descrições curtas e filtros por camisolas, hoodies e calças.",
    filters: "Filtros", all: "Tudo", shirts: "Camisolas", pants: "Calças", checkoutTitle: "Finalizar encomenda", checkoutIntro: "Revê as peças, aplica o promo code e finaliza a encomenda com a morada e pagamento.", orderSummary: "Resumo", promo: "Promo code",
    apply: "Aplicar", delivery: "Morada de entrega", payment: "Pagamento", finishOrder: "Ir para pagamento seguro", help: "Ajuda",
    add: "Adicionar", continueShopping: "Continuar a comprar", fullName: "Nome completo", phone: "Telemóvel",
    address: "Morada", city: "Cidade", zip: "Código postal",
    colorLabel: "Cor", colorBlack: "Preto", colorWhite: "Branco", colorPurple: "Roxo", colorOrange: "Laranja", colorGreen: "Verde", colorGold: "Dourado", colorRed: "Vermelho",
    productDesc: "Corte oversized, gráfico grande e presença streetwear.", upcomingDesc: "Preview do próximo lançamento A&A STREET.", comingSoonTitle: "Em breve", comingSoonText: "Próximo lançamento A&A STREET.", emptyCart: "O carrinho está vazio.",
    newsletterOk: "Subscrição guardada. Vais receber novidades dos próximos drops.", orderOk: "Encomenda {id} criada com sucesso. Total: {total}.",
    securePayNote: "Pagamento seguro por Stripe Checkout. Apple Pay e cartão são processados pelo Stripe e depois transferidos para o IBAN da marca.",
    mbwayManualNote: "Pagamento MB WAY manual para {phone}. Depois de criares o pedido, faz a transferência com o número da encomenda na descrição.",
    manualOrderOk: "Pedido {id} criado. Total: {total}. Faz o MB WAY para {phone} e guarda este número de encomenda.",
    ibanSetupNote: "O IBAN de recebimento deve ficar configurado na conta Stripe: {iban}.",
    localPaymentUnavailable: "Para usar pagamentos reais, publica o site no Netlify com as funções serverless e as chaves Stripe configuradas.",
    redirectingPayment: "A abrir pagamento seguro...",
    paymentError: "Não foi possível abrir o pagamento. Confirma as chaves Stripe no Netlify e tenta novamente.",
    successTitle: "Pagamento recebido",
    successChecking: "A confirmar o estado da encomenda...",
    successPaid: "Pagamento confirmado. A tua encomenda ficou registada.",
    successPending: "A encomenda foi criada, mas o pagamento ainda está pendente.",
    agentIntroOrder: "Diz o número da encomenda e dou-te estado, envio e tracking. Exemplo: AA-1042.",
    agentIntroStylist: "Conta-me o teu estilo: oversized, clean, basket, graffiti, cores favoritas. Recomendo peças do drop.",
    agentIntroSize: "Diz altura, peso e fit pretendido. Ajudo a escolher S, M, L ou XL.",
    agentReplyOrder: "Encomenda {text}: pagamento confirmado, preparação em curso e tracking previsto em 24h.",
    agentReplyStylist: "Para um look urbano forte: combina a Built To Ball Tee com calças cargo pretas. Se preferes clean, escolhe a Target Tee branca.",
    agentReplySize: "Para fit oversized escolhe o teu tamanho normal. Para um look mais largo, sobe um tamanho. Se estiveres entre tamanhos, recomenda-se o maior.",
    aboutBody: `<p>A&A STREET nasceu da vontade de criar roupa com identidade, atitude e presença.</p><p>Somos uma marca streetwear criada para quem gosta de se expressar através do estilo, sem precisar dizer muito. Cada peça é pensada para transmitir confiança, conforto e personalidade, juntando um visual clean com detalhes marcantes.</p><p>A nossa primeira coleção representa o começo da nossa caminhada: o primeiro drop, a primeira visão e o primeiro passo para construir algo maior.</p><p>Mais do que roupa, queremos criar uma comunidade ligada à moda, à rua, à criatividade e à ambição.</p>`,
    contactsBody: `<p>Tens alguma dúvida, sugestão ou precisas de ajuda com uma encomenda?</p><p>Entra em contacto connosco:</p><p>Instagram: <a href="https://instagram.com/aa_streetline">@aa_streetline</a><br>TikTok: <a href="https://www.tiktok.com/@aa_streetline">@aa_streetline</a></p><p>Respondemos o mais rápido possível.</p><p>Para assuntos relacionados com encomendas, indica sempre o número do pedido para conseguirmos ajudar mais rapidamente.</p>`,
    termsBody: `<p>Ao comprar na A&A STREET, confirmas que os dados fornecidos para a encomenda são corretos e autorizas o tratamento necessário para pagamento, envio e apoio ao cliente.</p><p>As imagens representam os produtos da forma mais fiel possível. Pequenas diferenças de cor podem acontecer devido ao ecrã ou iluminação.</p><p>Pagamentos por Apple Pay, cartão e MB WAY devem ser processados por um prestador de pagamentos seguro quando a loja for publicada.</p><p>Para trocas, devoluções ou apoio, contacta-nos com o número da encomenda.</p>`
  },
  en: {
    navHome: "Home", navCatalog: "Catalog", navAbout: "About Us", navTerms: "Terms & Conditions", navContacts: "Contacts",
    cart: "Cart", heroText: "Streetwear with identity, attitude and presence. A first drop built around oversized pieces with urban energy.",
    shopDrop: "Shop collection", featuredTitle: "Featured tees", seeAll: "See all", shortTarget: "Technical look, heavy black base and red detail.",
    shortGame: "Brutal graphic with vintage court energy.", shortHustle: "Graffiti graphic made for daily presence.",
    agentsTitle: "Agents to shop better", agentsText: "Instant help for order status, urban styling and finding the correct size.",
    orderAgent: "Order status", stylistAgent: "Personal stylist", sizeAgent: "Size guide", footerText: "Get alerts for upcoming hoodie and pants launches.",
    newsletter: "Newsletter", subscribe: "Subscribe", catalogTitle: "Product gallery", catalogIntro: "Matching pieces grouped by color, with large photos, short descriptions and filters for tees, hoodies and pants.",
    filters: "Filters", all: "All", shirts: "Tees", pants: "Pants", checkoutTitle: "Checkout", checkoutIntro: "Review your pieces, apply a promo code and finish the order with address and payment.", orderSummary: "Summary", promo: "Promo code",
    apply: "Apply", delivery: "Delivery address", payment: "Payment", finishOrder: "Go to secure payment", help: "Help",
    add: "Add", continueShopping: "Continue shopping", fullName: "Full name", phone: "Phone",
    address: "Address", city: "City", zip: "Post code",
    colorLabel: "Color", colorBlack: "Black", colorWhite: "White", colorPurple: "Purple", colorOrange: "Orange", colorGreen: "Green", colorGold: "Gold", colorRed: "Red",
    productDesc: "Oversized cut, large graphic and streetwear presence.", upcomingDesc: "Preview of the next A&A STREET launch.", comingSoonTitle: "Coming soon", comingSoonText: "Next A&A STREET launch.", emptyCart: "Your cart is empty.",
    newsletterOk: "Subscription saved. You will receive updates about the next drops.", orderOk: "Order {id} created successfully. Total: {total}.",
    securePayNote: "Secure payment by Stripe Checkout. Apple Pay and card are processed by Stripe and then paid out to the brand IBAN.",
    mbwayManualNote: "Manual MB WAY payment to {phone}. After creating the order, send the transfer with the order number in the description.",
    manualOrderOk: "Order {id} created. Total: {total}. Pay by MB WAY to {phone} and keep this order number.",
    ibanSetupNote: "The payout IBAN must be configured in the Stripe account: {iban}.",
    localPaymentUnavailable: "To use real payments, publish the site on Netlify with serverless functions and Stripe keys configured.",
    redirectingPayment: "Opening secure payment...",
    paymentError: "Could not open payment. Check Stripe keys in Netlify and try again.",
    successTitle: "Payment received",
    successChecking: "Checking your order status...",
    successPaid: "Payment confirmed. Your order has been registered.",
    successPending: "The order was created, but payment is still pending.",
    agentIntroOrder: "Send your order number and I will give you the status, shipping stage and tracking. Example: AA-1042.",
    agentIntroStylist: "Tell me your style: oversized, clean, basketball, graffiti, favorite colors. I will recommend pieces from the drop.",
    agentIntroSize: "Tell me your height, weight and preferred fit. I will help you choose S, M, L or XL.",
    agentReplyOrder: "Order {text}: payment confirmed, preparation in progress and tracking expected within 24h.",
    agentReplyStylist: "For a strong urban look: match the Built To Ball Tee with black cargo pants. For a cleaner fit, choose the white Target Tee.",
    agentReplySize: "For an oversized fit, choose your usual size. For a wider look, size up. If you are between sizes, choose the larger one.",
    aboutBody: `<p>A&A STREET was born from the desire to create clothing with identity, attitude and presence.</p><p>We are a streetwear brand for people who express themselves through style without needing to say much. Every piece is designed to transmit confidence, comfort and personality, combining a clean look with striking details.</p><p>Our first collection represents the beginning of our journey: the first drop, the first vision and the first step toward building something bigger.</p><p>More than clothing, we want to create a community connected to fashion, the street, creativity and ambition.</p>`,
    contactsBody: `<p>Have a question, suggestion or need help with an order?</p><p>Contact us:</p><p>Instagram: <a href="https://instagram.com/aa_streetline">@aa_streetline</a><br>TikTok: <a href="https://www.tiktok.com/@aa_streetline">@aa_streetline</a></p><p>We reply as quickly as possible.</p><p>For order-related questions, always include your order number so we can help faster.</p>`,
    termsBody: `<p>By buying from A&A STREET, you confirm that your order details are correct and authorize the processing needed for payment, shipping and customer support.</p><p>Images show products as accurately as possible. Small color differences may happen due to screens or lighting.</p><p>Apple Pay, card and MB WAY payments should be processed by a secure payment provider when the shop is published.</p><p>For exchanges, returns or support, contact us with your order number.</p>`
  },
  fr: {
    navHome: "Accueil", navCatalog: "Catalogue", navAbout: "À Propos", navTerms: "Conditions", navContacts: "Contacts",
    cart: "Panier", heroText: "Streetwear avec identité, attitude et présence. Premier drop centré sur des pièces oversize à énergie urbaine.",
    shopDrop: "Voir la collection", featuredTitle: "T-shirts en vedette", seeAll: "Tout voir", shortTarget: "Look technique, base noire forte et détail rouge.",
    shortGame: "Graphisme puissant avec une énergie de terrain vintage.", shortHustle: "Graphisme graffiti pour une présence quotidienne.",
    agentsTitle: "Agents pour mieux acheter", agentsText: "Aide instantanée pour le statut de commande, le style urbain et la bonne taille.",
    orderAgent: "Statut commande", stylistAgent: "Styliste personnel", sizeAgent: "Guide des tailles", footerText: "Reçois les alertes des prochains lancements hoodies et pantalons.",
    newsletter: "Newsletter", subscribe: "S'inscrire", catalogTitle: "Galerie produits", catalogIntro: "Pièces identiques regroupées par couleur, avec grandes photos, descriptions courtes et filtres pour t-shirts, hoodies et pantalons.",
    filters: "Filtres", all: "Tout", shirts: "T-shirts", pants: "Pantalons", checkoutTitle: "Finaliser la commande", checkoutIntro: "Vérifie les pièces, applique un code promo et finalise la commande avec adresse et paiement.", orderSummary: "Résumé", promo: "Code promo",
    apply: "Appliquer", delivery: "Adresse de livraison", payment: "Paiement", finishOrder: "Paiement sécurisé", help: "Aide",
    add: "Ajouter", continueShopping: "Continuer les achats", fullName: "Nom complet", phone: "Téléphone",
    address: "Adresse", city: "Ville", zip: "Code postal",
    colorLabel: "Couleur", colorBlack: "Noir", colorWhite: "Blanc", colorPurple: "Violet", colorOrange: "Orange", colorGreen: "Vert", colorGold: "Or", colorRed: "Rouge",
    productDesc: "Coupe oversize, grand graphisme et présence streetwear.", upcomingDesc: "Aperçu du prochain lancement A&A STREET.", comingSoonTitle: "Bientôt", comingSoonText: "Prochain lancement A&A STREET.", emptyCart: "Le panier est vide.",
    newsletterOk: "Inscription enregistrée. Tu recevras les nouvelles des prochains drops.", orderOk: "Commande {id} créée avec succès. Total : {total}.",
    securePayNote: "Paiement sécurisé par Stripe Checkout. Apple Pay et carte sont traités par Stripe puis versés sur l'IBAN de la marque.",
    mbwayManualNote: "Paiement MB WAY manuel vers {phone}. Après la création de la commande, fais le transfert avec le numéro de commande en description.",
    manualOrderOk: "Commande {id} créée. Total : {total}. Paie par MB WAY vers {phone} et garde ce numéro de commande.",
    ibanSetupNote: "L'IBAN de versement doit être configuré dans le compte Stripe : {iban}.",
    localPaymentUnavailable: "Pour utiliser les paiements réels, publie le site sur Netlify avec les fonctions serverless et les clés Stripe configurées.",
    redirectingPayment: "Ouverture du paiement sécurisé...",
    paymentError: "Impossible d'ouvrir le paiement. Vérifie les clés Stripe dans Netlify et réessaie.",
    successTitle: "Paiement reçu",
    successChecking: "Vérification de la commande...",
    successPaid: "Paiement confirmé. Ta commande a été enregistrée.",
    successPending: "La commande a été créée, mais le paiement est encore en attente.",
    agentIntroOrder: "Envoie ton numéro de commande et je te donne le statut, l'expédition et le tracking. Exemple : AA-1042.",
    agentIntroStylist: "Dis-moi ton style : oversize, clean, basket, graffiti, couleurs préférées. Je recommande des pièces du drop.",
    agentIntroSize: "Indique ta taille, ton poids et le fit voulu. Je t'aide à choisir S, M, L ou XL.",
    agentReplyOrder: "Commande {text} : paiement confirmé, préparation en cours et tracking prévu sous 24h.",
    agentReplyStylist: "Pour un look urbain fort : combine la Built To Ball Tee avec un cargo noir. Pour un style plus clean, choisis la Target Tee blanche.",
    agentReplySize: "Pour un fit oversize, prends ta taille habituelle. Pour un rendu plus large, prends une taille au-dessus. Entre deux tailles, choisis la plus grande.",
    aboutBody: `<p>A&A STREET est née de l'envie de créer des vêtements avec identité, attitude et présence.</p><p>Nous sommes une marque streetwear créée pour celles et ceux qui aiment s'exprimer à travers le style, sans avoir besoin d'en dire trop. Chaque pièce transmet confiance, confort et personnalité, avec un visuel clean et des détails marquants.</p><p>Notre première collection représente le début de notre parcours : le premier drop, la première vision et le premier pas vers quelque chose de plus grand.</p><p>Plus que des vêtements, nous voulons créer une communauté liée à la mode, à la rue, à la créativité et à l'ambition.</p>`,
    contactsBody: `<p>Une question, une suggestion ou besoin d'aide avec une commande ?</p><p>Contacte-nous :</p><p>Instagram : <a href="https://instagram.com/aa_streetline">@aa_streetline</a><br>TikTok : <a href="https://www.tiktok.com/@aa_streetline">@aa_streetline</a></p><p>Nous répondons le plus rapidement possible.</p><p>Pour les commandes, indique toujours le numéro de commande afin que nous puissions t'aider plus vite.</p>`,
    termsBody: `<p>En achetant chez A&A STREET, tu confirmes que les informations de commande sont correctes et autorises le traitement nécessaire au paiement, à la livraison et au support client.</p><p>Les images représentent les produits aussi fidèlement que possible. De petites différences de couleur peuvent apparaître selon l'écran ou la lumière.</p><p>Apple Pay, carte et MB WAY doivent être traités par un prestataire de paiement sécurisé lorsque la boutique est publiée.</p><p>Pour échanges, retours ou assistance, contacte-nous avec ton numéro de commande.</p>`
  }
};

const products = [
  { id: "target", name: "Built Different Target Tee", category: "camisolas", price: 34.90, rating: 4.9, variants: [
    { id: "p1", color: "black", image: "assets/product-01.png" },
    { id: "p4", color: "white", image: "assets/product-04.png" }
  ] },
  { id: "global-grind", name: "Global Grind Tee", category: "camisolas", price: 34.90, rating: 4.8, variants: [
    { id: "p2", color: "white", image: "assets/product-02.png" },
    { id: "p3", color: "black", image: "assets/product-03.png" }
  ] },
  { id: "game-time", name: "Game Time Tee", category: "camisolas", price: 36.90, rating: 4.8, variants: [
    { id: "p5", color: "white", image: "assets/product-05.png" },
    { id: "p6", color: "black", image: "assets/product-06.png" }
  ] },
  { id: "court-vision", name: "Court Vision Tee", category: "camisolas", price: 37.90, rating: 4.9, variants: [
    { id: "p7", color: "white", image: "assets/product-07.png" },
    { id: "p10", color: "black", image: "assets/product-10.png" }
  ] },
  { id: "built-to-ball", name: "Built To Ball Tee", category: "camisolas", price: 37.90, rating: 4.9, variants: [
    { id: "p8", color: "black", accent: "purple", image: "assets/product-08.png" },
    { id: "p13", color: "white", accent: "purple", image: "assets/product-13.png" }
  ] },
  { id: "chase-rim", name: "Chase The Rim Tee", category: "camisolas", price: 35.90, rating: 4.7, variants: [
    { id: "p9", color: "black", image: "assets/product-09.png" },
    { id: "p14", color: "white", image: "assets/product-14.png" }
  ] },
  { id: "no-off-days", name: "No Off Days Tee", category: "camisolas", price: 35.90, rating: 4.8, variants: [
    { id: "p11", color: "white", image: "assets/product-11.png" },
    { id: "p12", color: "black", image: "assets/product-12.png" }
  ] },
  { id: "soul-hustle", name: "Soul Hustle Tee", category: "camisolas", price: 34.90, rating: 4.7, variants: [
    { id: "p15", color: "white", accent: "purple", image: "assets/product-15.png" },
    { id: "p17", color: "black", accent: "purple", image: "assets/product-17.png" }
  ] },
  { id: "streetline-hoop", name: "Streetline Hoop Tee", category: "camisolas", price: 34.90, rating: 4.8, variants: [
    { id: "p16", color: "white", accent: "purple", image: "assets/product-16.png" },
    { id: "p18", color: "black", accent: "orange", image: "assets/product-18.png" }
  ] },
  { id: "cant-be-broke", name: "Can't Be Broke Tee", category: "camisolas", price: 35.90, rating: 4.7, variants: [
    { id: "p19", color: "white", accent: "green", image: "assets/product-19.png" },
    { id: "p20", color: "black", accent: "green", image: "assets/product-20.png" }
  ] },
  { id: "money-talks", name: "Money Talks Tee", category: "camisolas", price: 35.90, rating: 4.8, variants: [
    { id: "p21", color: "white", accent: "gold", image: "assets/product-21.png" },
    { id: "p22", color: "black", accent: "gold", image: "assets/product-22.png" }
  ] },
  { id: "pray-play-repeat", name: "Pray Play Repeat Tee", category: "camisolas", price: 36.90, rating: 4.9, variants: [
    { id: "p23", color: "black", accent: "red", image: "assets/product-23.png" },
    { id: "p24", color: "white", accent: "red", image: "assets/product-24.png" }
  ] }
];

const colorHex = {
  black: "#151515",
  white: "#f8f5ed",
  purple: "#7551b8",
  orange: "#e36a19",
  green: "#56613d",
  gold: "#b68b36",
  red: "#b61d17"
};

function money(value) {
  return value.toLocaleString("pt-PT", { style: "currency", currency: "EUR" });
}

function colorName(color) {
  const key = `color${color.charAt(0).toUpperCase()}${color.slice(1)}`;
  return t[state.lang][key] || color;
}

function variantName(variant) {
  return variant.accent ? `${colorName(variant.color)} / ${colorName(variant.accent)}` : colorName(variant.color);
}

function swatchBackground(variant) {
  if (!variant.accent) return colorHex[variant.color];
  return `linear-gradient(135deg, ${colorHex[variant.color]} 0 48%, ${colorHex[variant.accent]} 52% 100%)`;
}

function findCartProduct(variantId) {
  for (const product of products) {
    const variant = product.variants.find(item => item.id === variantId);
    if (variant) return { product, variant };
  }
  return null;
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => {
    const found = findCartProduct(item.id);
    return found ? sum + found.product.price * item.qty : sum;
  }, 0);
}

function swatchButtons(product, selectedId) {
  return product.variants.map(variant => `
    <button class="swatch-button${variant.id === selectedId ? " active" : ""}" data-select-variant="${product.id}" data-variant="${variant.id}" title="${variantName(variant)}" aria-label="${variantName(variant)}">
      <span class="swatch" style="background:${swatchBackground(variant)}"></span>
    </button>
  `).join("");
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t[state.lang][el.dataset.i18n] || el.textContent);
  document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t[state.lang][el.dataset.i18nHtml] || "");
  document.querySelectorAll("[data-placeholder]").forEach(el => el.placeholder = t[state.lang][el.dataset.placeholder] || el.placeholder);
  const selector = document.getElementById("languageSelect");
  if (selector) selector.value = state.lang;
}

function saveCart() {
  localStorage.setItem("aaCart", JSON.stringify(state.cart));
  renderCart();
}

function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const visibleProducts = products.filter(p => filter === "all" || p.category === filter);
  if (!visibleProducts.length) {
    grid.innerHTML = `
      <article class="launch-notice">
        <p class="eyebrow">${t[state.lang].comingSoonTitle}</p>
        <h2>${t[state.lang].comingSoonText}</h2>
      </article>`;
    return;
  }
  visibleProducts.forEach(product => {
    const variant = product.variants[0];
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.product = product.id;
    card.innerHTML = `
      <img class="product-image" src="${variant.image}" alt="${product.name} ${variantName(variant)}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${t[state.lang].productDesc}</p>
        <div class="price-row"><span>${money(product.price)}</span><span class="stars">★★★★★ ${product.rating}</span></div>
        <div class="variant-row">
          <span>${t[state.lang].colorLabel}: <strong class="selected-color">${variantName(variant)}</strong></span>
          <div class="swatches">${swatchButtons(product, variant.id)}</div>
        </div>
        <div class="product-actions">
          <button data-add="${variant.id}">${t[state.lang].add}</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function renderCart() {
  const validCart = state.cart.filter(item => findCartProduct(item.id));
  if (validCart.length !== state.cart.length) {
    state.cart = validCart;
    localStorage.setItem("aaCart", JSON.stringify(state.cart));
  }
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0));
  const wrap = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");
  if (!wrap || !total) return;
  wrap.innerHTML = state.cart.length ? "" : `<p>${t[state.lang].emptyCart}</p>`;
  state.cart.forEach(item => {
    const found = findCartProduct(item.id);
    if (!found) return;
    const { product, variant } = found;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `<img src="${variant.image}" alt="${product.name} ${variantName(variant)}"><div><strong>${product.name}</strong><br><small>${variantName(variant)} · ${item.qty} x ${money(product.price)}</small></div><button data-remove="${variant.id}">×</button>`;
    wrap.appendChild(row);
  });
  const subtotal = cartSubtotal();
  const discount = state.promo === "AA10" ? subtotal * .1 : 0;
  total.textContent = money(Math.max(0, subtotal - discount));
}

function renderPaymentFields() {
  const holder = document.getElementById("paymentFields");
  if (!holder) return;
  const selected = document.querySelector("input[name='payment']:checked")?.value || "apple";
  if (selected === "mbway") {
    holder.innerHTML = `<p class="form-note">${t[state.lang].mbwayManualNote.replace("{phone}", STORE_MBWAY_PHONE)}</p>`;
  } else {
    holder.innerHTML = `<p class="form-note">${t[state.lang].securePayNote}<br>${t[state.lang].ibanSetupNote.replace("{iban}", STORE_PAYOUT_IBAN)}</p>`;
  }
}

function collectCheckoutCustomer(form) {
  const data = new FormData(form);
  return {
    name: data.get("name"),
    email: data.get("email"),
    phone: data.get("phone"),
    address: data.get("address"),
    city: data.get("city"),
    zip: data.get("zip"),
    country: "PT"
  };
}

async function createCheckoutSession(form) {
  const paymentPreference = document.querySelector("input[name='payment']:checked")?.value || "card";
  const response = await fetch("/.netlify/functions/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cart: state.cart,
      promoCode: state.promo,
      paymentPreference,
      customer: collectCheckoutCustomer(form)
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) throw new Error(data.error || "Checkout failed");
  return data;
}

async function createManualOrder(form) {
  const response = await fetch("/.netlify/functions/create-manual-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cart: state.cart,
      promoCode: state.promo,
      paymentMethod: "mbway",
      customer: collectCheckoutCustomer(form)
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.orderId) throw new Error(data.error || "Manual order failed");
  return data;
}

function openAgent(type) {
  const panel = document.getElementById("agentPanel");
  if (!panel) return;
  state.agent = type;
  const titles = { order: t[state.lang].orderAgent, stylist: t[state.lang].stylistAgent, size: t[state.lang].sizeAgent };
  document.getElementById("agentTitle").textContent = titles[type];
  const messages = document.getElementById("agentMessages");
  const intro = { order: t[state.lang].agentIntroOrder, stylist: t[state.lang].agentIntroStylist, size: t[state.lang].agentIntroSize };
  messages.innerHTML = `<div class="msg">${intro[type]}</div>`;
  panel.classList.add("open");
}

function agentReply(text) {
  if (state.agent === "order") return t[state.lang].agentReplyOrder.replace("{text}", text || "AA-1042");
  if (state.agent === "stylist") return t[state.lang].agentReplyStylist;
  return t[state.lang].agentReplySize;
}

document.addEventListener("click", event => {
  const variantButton = event.target.closest("[data-select-variant]");
  if (variantButton) {
    event.preventDefault();
    const product = products.find(item => item.id === variantButton.dataset.selectVariant);
    const variant = product?.variants.find(item => item.id === variantButton.dataset.variant);
    const card = variantButton.closest(".product-card");
    if (!product || !variant || !card) return;
    card.querySelector(".product-image").src = variant.image;
    card.querySelector(".product-image").alt = `${product.name} ${variantName(variant)}`;
    card.querySelector(".selected-color").textContent = variantName(variant);
    card.querySelector("[data-add]").dataset.add = variant.id;
    card.querySelectorAll(".swatch-button").forEach(button => button.classList.remove("active"));
    variantButton.classList.add("active");
    return;
  }
  const addId = event.target.dataset.add;
  if (addId) {
    const existing = state.cart.find(item => item.id === addId);
    if (existing) existing.qty += 1; else state.cart.push({ id: addId, qty: 1 });
    saveCart();
  }
  const removeId = event.target.dataset.remove;
  if (removeId) {
    state.cart = state.cart.filter(item => item.id !== removeId);
    saveCart();
  }
  const agent = event.target.dataset.agent;
  if (agent) openAgent(agent);
});

document.addEventListener("change", event => {
  if (event.target.id === "languageSelect") {
    state.lang = event.target.value;
    localStorage.setItem("aaLang", state.lang);
    applyTranslations();
    renderProducts(document.querySelector(".filter.active")?.dataset.filter || "all");
  }
  if (event.target.name === "payment") renderPaymentFields();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.getElementById("applyPromo")?.addEventListener("click", event => {
  event.preventDefault();
  state.promo = document.getElementById("promoCode").value.trim().toUpperCase();
  renderCart();
});

document.getElementById("checkoutForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  if (!state.cart.length) return;
  const message = document.getElementById("orderMessage");
  if (window.location.protocol === "file:") {
    message.textContent = t[state.lang].localPaymentUnavailable;
    return;
  }
  const paymentPreference = document.querySelector("input[name='payment']:checked")?.value || "card";
  if (paymentPreference === "mbway") {
    message.textContent = t[state.lang].redirectingPayment;
    try {
      const order = await createManualOrder(event.target);
      const total = money(order.amount / 100);
      state.cart = [];
      saveCart();
      message.textContent = t[state.lang].manualOrderOk
        .replace("{id}", order.orderId)
        .replace("{total}", total)
        .replace("{phone}", order.mbwayPhone || STORE_MBWAY_PHONE);
    } catch (error) {
      message.textContent = `${t[state.lang].paymentError} ${error.message}`;
    }
    return;
  }
  message.textContent = t[state.lang].redirectingPayment;
  try {
    const session = await createCheckoutSession(event.target);
    localStorage.setItem("aaPendingCart", JSON.stringify(state.cart));
    window.location.href = session.url;
  } catch (error) {
    message.textContent = `${t[state.lang].paymentError} ${error.message}`;
  }
});

document.getElementById("newsletterForm")?.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterMessage").textContent = t[state.lang].newsletterOk;
  event.target.reset();
});

document.getElementById("agentClose")?.addEventListener("click", () => document.getElementById("agentPanel").classList.remove("open"));
document.getElementById("agentForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("agentInput");
  const messages = document.getElementById("agentMessages");
  messages.insertAdjacentHTML("beforeend", `<div class="msg user">${input.value}</div><div class="msg">${agentReply(input.value)}</div>`);
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});

async function renderOrderStatus() {
  const statusBox = document.getElementById("orderStatus");
  if (!statusBox) return;
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get("session_id");
  statusBox.textContent = t[state.lang].successChecking;
  if (!sessionId || window.location.protocol === "file:") {
    statusBox.textContent = t[state.lang].successPending;
    return;
  }
  try {
    const response = await fetch(`/.netlify/functions/order-status?session_id=${encodeURIComponent(sessionId)}`);
    const data = await response.json();
    if (data.payment_status === "paid") {
      state.cart = [];
      saveCart();
      localStorage.removeItem("aaPendingCart");
      statusBox.textContent = `${t[state.lang].successPaid} ${data.amount ? money(data.amount / 100) : ""}`;
    } else {
      statusBox.textContent = t[state.lang].successPending;
    }
  } catch (error) {
    statusBox.textContent = t[state.lang].successPending;
  }
}

applyTranslations();
renderProducts();
renderCart();
renderPaymentFields();
renderOrderStatus();
