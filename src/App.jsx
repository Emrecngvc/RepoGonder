import { useEffect, useState } from 'react'
import './App.css'
import PageContainer from './container/PageContainer'
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'
import Loading from './components/loading'
import Drawer from '@mui/material/Drawer';
import { useDispatch, useSelector } from 'react-redux'
import Product from './components/Product'
import { calculateBasket, deleteBasket, setDrawer } from './redux/slices/basketSlice'



function App() {

  const { products, drawer, totalAmount } = useSelector((store) => store.basket)
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(calculateBasket())
  }, [])

  const deleteHandle = (id) => {
    dispatch(deleteBasket())
  }



  return (
    <div>
      <PageContainer>
        <Header />
        <RouterConfig />
        <Loading />
        <Drawer className='drawer' sx={{ padding: '20px' }} onClose={() => dispatch(setDrawer())} anchor='right' open={drawer}>
          {
            products && products.map((product) => {
              return (
                <div>
                  <div className='flex-row' style={{ padding: '20px' }}>
                    <img style={{ marginRight: '5PX' }} src={product.image} width={50} height={50} />
                    <p style={{ width: '320px', marginRight: '5px' }}>{product.title}({product.count})</p>
                    <p style={{ fontWeight: 'bold', marginRight: '20px', width: '60px', padding: '10px' }}>{product.price}Pound</p>
                    <button onClick={() => dispatch(deleteHandle(product.id))} style={{ padding: '5px', borderRadius: '5px', backgroundColor: 'red', border: 'none', color: '#fff', width: '50px' }}>Delete</button>
                  </div>

                </div>
              )
            })
          }
          <div>
            <p style={{ textAlign: 'center' }}>Total Amount : {totalAmount}</p>
          </div>
        </Drawer>
      </PageContainer>

    </div>
  )
}

export default App
