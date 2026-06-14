import React from 'react'
import { products } from '../products.js'
import ProductDetails from './ProductDetails'

function ProductContainer() {
  const productLength = products.length
  return (
    <main>
      {productLength > 0 ? (
        <section className="products">
          {products.map((product) => {
            return (
              <ProductDetails productObj={product} key={product.productName} />
            )
          })}
        </section>
      ) : (
        <p>Products will be available soon</p>
      )}
    </main>
  )
}

export default ProductContainer
