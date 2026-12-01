/** Título de página de produto — sempre string plana (evita <!-- --> no <title> do React). */
// Palavra-chave primeiro e marca no fim: o Google corta títulos em ~60 caracteres,
// e o formato antigo ("GGL Móveis de Aço | Categoria - Produto") gastava o início com a marca.
export function productPageTitle(categoryName, productName) {
  const cat = String(categoryName ?? "").trim();
  const prod = String(productName ?? "").trim();
  if (cat && prod) return `${cat} de Aço ${prod} | GGL Móveis de Aço`;
  if (prod) return `${prod} | GGL Móveis de Aço`;
  if (cat) return `${cat} | GGL Móveis de Aço`;
  return "GGL Móveis de Aço";
}
