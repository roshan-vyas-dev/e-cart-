import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Badge } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { searchProduct } from '../Redux/slice/productSlice';

function Header({ insideHome }) {

  const dispatch = useDispatch()
  const { wishlist } = useSelector(state => state.wishlistReducer)
  const cart =useSelector(state=>state.cartReducer)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    setWishlistCount(wishlist?.length || 0)
    setCartCount(cart.length)
  }, [wishlist,cart])

  return (
    <div>

      <Navbar expand="lg" className="bg-primary fixed-top ps-4 pe-4">
        <Container fluid>
          <Navbar.Brand ><Link to={'/'} style={{ textDecoration: "none", fontSize: "30px", color: "White", }}><i className="fa-brands fa-asymmetrik"></i> <span style={{ color: "White" }}> QuickCart</span>

          </Link></Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />

          {insideHome && <Form.Control
            type="search"
            placeholder="Search"
            className="ms-5 w-25"
            aria-label="Search"
            onChange={e => dispatch(searchProduct(e.target.value.toLowerCase()))}
          />}
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="ms-auto "
              style={{ maxHeight: '100px' }}
              navbarScroll
            >

              <Nav.Link
                as={Link}
                to="/Whishlist"
                className="btn  btn-success me-3 d-flex align-items-center"
              >
                <i className="fa-solid fa-heart me-2"></i>
                Wishlist
                <Badge bg="danger" className="ms-2">{wishlistCount}</Badge>
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/Cart"
                className="btn  btn-success   d-flex align-items-center"
              >
                <i className="fa-solid fa-cart-shopping me-2"></i>
                Cart
                <Badge bg="warning" text="dark" className="ms-2">{cartCount}</Badge>
              </Nav.Link>



            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>

    </div>
  )
}


export default Header
