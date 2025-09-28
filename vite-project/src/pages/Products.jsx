import React from 'react';
import ProductList from '../components/ProductList';

const Products = ({ products, searchTerm }) => {
  return (
    <div className="products-page">
      <div className="container">
        <ProductList products={products} searchTerm={searchTerm} />
      </div>
    </div>
  );
};

export default Products;
