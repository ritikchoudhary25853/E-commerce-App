export function sortProducts(products, sortKey) {
  const sorted = [...products];

  if (sortKey === 'price-asc') {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sortKey === 'price-desc') {
    return sorted.sort((a, b) => b.price - a.price);
  }

  if (sortKey === 'rating') {
    return sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted.sort((a, b) => b.id - a.id);
}

export function filterByPrice(products, maxPrice) {
  if (!maxPrice) {
    return products;
  }

  return products.filter((product) => product.price <= Number(maxPrice));
}
