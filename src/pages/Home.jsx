import React, { useEffect } from 'react'
import { Col, Row, Button, Card, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import { fetchProducts } from '../Redux/slice/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../Redux/slice/whishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'





function Home() {

  const dispatch = useDispatch()

  const { allProducts, loading, error } = useSelector(state => state.productReducer)

  const { wishlist } = useSelector((state) => state.wishlistReducer)

  const cart = useSelector(state => state.cartReducer)




  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  // console.log(allProducts);

  const handleWhishlist = (product) => {
    const existingProduct = wishlist?.find(item => item?.id === product?.id);

    if (existingProduct) {
      alert('item already existed')
    } else {
      dispatch(addToWishlist({
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price
      }))
    }


  }


  const handleCart = (product) => {
    const existingProduct = cart.find(item => item.id == product.id)

    if (existingProduct) {
      dispatch(addToCart(product))
      alert("items added")

    } else {
      dispatch(addToCart(product))
      alert("item added")
    }
  }


  return (
    <div>
      <Header insideHome />
      <div className='container-fluid' style={{ marginTop: "100px" }}>
        {loading ? <div className='text-center mt-5'>
          <Spinner animation="border" variant="info" />

        </div> :
          <Row>
            {
              allProducts?.length > 0 ? allProducts?.map(product => (
                <Col key={product?.id}>
                  <Card style={{ width: '18rem', marginTop: "20px" }} >
                    <Link to={`/view/${product.id}`}><Card.Img variant="top" src={product?.thumbnail} /></Link>

                    <Card.Body>
                      <Card.Title>{product?.title}</Card.Title>
                      <Card.Text>
                        {product?.description?.slice(0, 20)}...
                      </Card.Text>

                      <div className='d-flex justify-content-between'>
                        <Button variant="primary" onClick={() => handleWhishlist(product)}><i className="fa-solid fa-heart "></i></Button>
                        <Button onClick={() => handleCart(product)} variant="primary"><i className="fa-solid fa-cart-shopping"></i></Button>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>
              )) : <h3 className="text-center mt-5">No products found</h3>
            }
          </Row>}

      </div>
    </div>
  )
}

export default Home
