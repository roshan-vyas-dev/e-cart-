import React from 'react'
import { Col, Row, Button, Card } from 'react-bootstrap'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishlist } from '../Redux/slice/whishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'




function Wishlist() {
  const dispatch = useDispatch()
  const { wishlist } = useSelector(state => state.wishlistReducer)


  const handleCart = (product) => {
    dispatch(addToCart(product))
    dispatch(removeWishlist(product.id))
  }


  return (
    <div>
      <Header />
      <div className='container-fluid' style={{ marginTop: "100px" }}>
        <Row>
          {wishlist?.length > 0 ? wishlist.map((product) => (
            <Col key={product.id}>
              <Card style={{ width: '18rem', marginTop: "20px" }}>
                <Card.Img variant="top" src={product.thumbnail} />

                <Card.Body>
                  <Card.Title>{product.title.slice(0, 20)}...</Card.Title>
                  <Card.Text>
                    {product.description?.slice(0, 20)}...
                  </Card.Text>

                  <div className='d-flex justify-content-between'>
                    <Button variant="primary" onClick={() => dispatch(removeWishlist(product.id))}><i className="fa-solid fa-trash" ></i></Button>
                    <Button variant="primary" onClick={() => handleCart(product)}><i className="fa-solid fa-cart-shopping"></i></Button>
                  </div>

                </Card.Body>
              </Card>
            </Col>
          )) : <div className='text-center'>
            <img src="data:image/jpeg;base64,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" alt="" />
            <h1 className='text-danger mt-5'>Your Whishlist Is Empty...</h1>
          </div>}
        </Row>

      </div>
    </div>
  )
}

export default Wishlist
