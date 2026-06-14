const products = [
  { id: "target", name: "Built Different Target Tee", price: 3490, variants: [
    { id: "p1", color: "Preto", image: "assets/product-01.png" },
    { id: "p4", color: "Branco", image: "assets/product-04.png" }
  ] },
  { id: "global-grind", name: "Global Grind Tee", price: 3490, variants: [
    { id: "p2", color: "Branco", image: "assets/product-02.png" },
    { id: "p3", color: "Preto", image: "assets/product-03.png" }
  ] },
  { id: "game-time", name: "Game Time Tee", price: 3690, variants: [
    { id: "p5", color: "Branco", image: "assets/product-05.png" },
    { id: "p6", color: "Preto", image: "assets/product-06.png" }
  ] },
  { id: "court-vision", name: "Court Vision Tee", price: 3790, variants: [
    { id: "p7", color: "Branco", image: "assets/product-07.png" },
    { id: "p10", color: "Preto", image: "assets/product-10.png" }
  ] },
  { id: "built-to-ball", name: "Built To Ball Tee", price: 3790, variants: [
    { id: "p8", color: "Preto / Roxo", image: "assets/product-08.png" },
    { id: "p13", color: "Branco / Roxo", image: "assets/product-13.png" }
  ] },
  { id: "chase-rim", name: "Chase The Rim Tee", price: 3590, variants: [
    { id: "p9", color: "Preto", image: "assets/product-09.png" },
    { id: "p14", color: "Branco", image: "assets/product-14.png" }
  ] },
  { id: "no-off-days", name: "No Off Days Tee", price: 3590, variants: [
    { id: "p11", color: "Branco", image: "assets/product-11.png" },
    { id: "p12", color: "Preto", image: "assets/product-12.png" }
  ] },
  { id: "soul-hustle", name: "Soul Hustle Tee", price: 3490, variants: [
    { id: "p15", color: "Branco / Roxo", image: "assets/product-15.png" },
    { id: "p17", color: "Preto / Roxo", image: "assets/product-17.png" }
  ] },
  { id: "streetline-hoop", name: "Streetline Hoop Tee", price: 3490, variants: [
    { id: "p16", color: "Branco / Roxo", image: "assets/product-16.png" },
    { id: "p18", color: "Preto / Laranja", image: "assets/product-18.png" }
  ] },
  { id: "cant-be-broke", name: "Can't Be Broke Tee", price: 3590, variants: [
    { id: "p19", color: "Branco / Verde", image: "assets/product-19.png" },
    { id: "p20", color: "Preto / Verde", image: "assets/product-20.png" }
  ] },
  { id: "money-talks", name: "Money Talks Tee", price: 3590, variants: [
    { id: "p21", color: "Branco / Dourado", image: "assets/product-21.png" },
    { id: "p22", color: "Preto / Dourado", image: "assets/product-22.png" }
  ] },
  { id: "pray-play-repeat", name: "Pray Play Repeat Tee", price: 3690, variants: [
    { id: "p23", color: "Preto / Vermelho", image: "assets/product-23.png" },
    { id: "p24", color: "Branco / Vermelho", image: "assets/product-24.png" }
  ] }
];

exports.findVariant = function findVariant(variantId) {
  for (const product of products) {
    const variant = product.variants.find(item => item.id === variantId);
    if (variant) return { product, variant };
  }
  return null;
};
