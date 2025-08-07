import React, { createContext, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import Buy from './components/buy';
import CartSidebar from './components/CartSidebar';
import Login from './components/login';
import Register from './components/Register';


export const createData = createContext(null)
function ParentComponent() {

  const [cardData, setCardData] = useState([
    {
      id: 1,
      img: "samsung-galaxy.jpg",
      subimg: ["samsung-galaxy-m06-5g-right-side.jpg",
        "samsung-varients.jpg",
        "sansung-side.jpg"],
      name: "Samsung",
      Price: 200,
      quantity: 1,
      like: false,
      maxQty: 2
    },
    {
      id: 2,
      img: "realme.jpg",
      subimg: ["realme-spec.jpg",
        "realme-narzo-n61-vareints.jpg",
        "realme-back.jpg"],
      name: "Realme",
      Price: 100,
      quantity: 1,
      like: false,
      maxQty: 3
    },
    {
      id: 3,
      img: "redme.jpg",
      subimg: ["redmi-spec.jpg",
        "redmi-varients.jpg",
        "Xiaomi-Redmi-A4-back.jpg"],
      name: "Redmi",
      Price: 150,
      quantity: 1,
      like: false,
      maxQty: 2
    },
    {
      id: 4,
      img: "iqoo.jpg",
      subimg: ["iqoo-spec.jpg",
        "iQOO-Z10-varients.jpg",
        "iqoo-back.jpg"],
      name: "IQOO",
      Price: 200,
      quantity: 1,
      like: false,
      maxQty: 3
    },
    {
      id: 5,
      img: "Oppo-Find-X8-Pro-I.jpg",
      subimg: ["oppo-find-x8-pro-spec.jpg",
        "oppo-find-x8-varients.jpg",
        "oppo-find-x8-pro-back.jpg"],
      name: "OPPO",
      Price: 100,
      quantity: 1,
      like: false,
      maxQty: 2
    },
    {
      id: 6, img: "Vivo-x200-pro.jpg", subimg: ["Vivo-x200-pro-spec.jpeg",
        "Vivo-x200-pro-varients.jpg",
        "vivo-x200-pro-front-side.jpg"], name: "Vivo", Price: 350, quantity: 1, like: false, maxQty: 3
    },

    {
      id: 7, img: "infinix-hot9.jpg", subimg: ["infinix-hot-9-spec.jpg",
        "infinix-hot-9-varients.jpg",
        "infinix-hot-9-back.jpg"], name: "Infinix", Price: 250, quantity: 1, like: false, maxQty: 2
    },

    {
      id: 8, img: "Apple-iPhone-16-Pro.jpg", subimg: ["Apple-iPhone-16-Pro-vareints.jpg",
        "Apple-iPhone-16-Pro-vareints.jpg",
        "Apple-iPhone-16-Pro-back.jpg"], name: "Apple", Price: 100, quantity: 1, like: false, maxQty: 2
    },

    {
      id: 9, img: "lava-agni-3.jpg", subimg: ["Lava-Agni-3-spec.jpg",
        "lava-agni-3-varients.jpg",
        "lava-agni-3-back.jpg"], name: "Lava", Price: 150, quantity: 1, like: false, maxQty: 2
    },

    {
      id: 10, img: "motorola-edge-60-pro.jpg", subimg: ["motorola-edge-60-pro-spec.jpg",
        "motorola-edge-60-pro-varients.jpg",
        "motorola-edge-60-pro-back.jpg"], name: "Motorola", Price: 200, quantity: 1, like: false, maxQty: 2
    },

    {
      id: 11, img: "asus-rog-9-pro.jpg", subimg: ["asus-rog-9-pro-spec.jpg",
        "ASUS-ROG-Phone-9-varients.jpg",
        "asus-rog-9-pro-back.jpg"], name: "Asus", Price: 350, quantity: 1, like: false, maxQty: 2
    },

    {
      id: 12, img: "Huawei-Mate-XT-back.jpg", subimg: ["Huawei-Mate-XT-spec.jpg",
        "Huawei-Mate-XT-varients.jpg",
        "Huawei-Mate-XT.jpg"], name: "Huawei", Price: 400, quantity: 1, like: false, maxQty: 2
    },

  ])

  return (
    <BrowserRouter>
      <createData.Provider value={{ cardData, setCardData }}>
        <Routes>
            <Route path='/' element={<App/>} />
            <Route path='/buy/:id' element={<Buy />} />
            <Route path='/cart' element={<CartSidebar />} />
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
        </Routes>
      </createData.Provider>
    </BrowserRouter>
  )
}

export default ParentComponent