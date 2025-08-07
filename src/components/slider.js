import React, { useState } from 'react'
import { GrPrevious , GrFormNext } from "react-icons/gr";

import "./slider.css"



function Slider() {
    
    const images = ["image-carousal1.jpeg", "image-carousal2.jpeg",]

    const [currentSlide, setcurrentSlide] = useState(0);

    const prevSlide = ()=>{
        setcurrentSlide((prev)=> (prev-1 + images.length)  %  images.length)
    }
    const nextSlide = ()=>{
        setcurrentSlide((prev)=>(prev+1 + images.length)% images.length);
    }

    
  return (
    <>
        <div className='slider'>
            <button className='prev' onClick={prevSlide}><GrPrevious/></button>
            {
                images.map((img, index)=>{
                    return(
                         <div className={`slide ${index === currentSlide ? 'active ': ''}`} key={index}>
                        {index === currentSlide && <img src={img} alt="Slider-images" className='Slider-images' />}
                    </div>
                    )
                   
                })
            }
            <button className='next' onClick={nextSlide}><GrFormNext/></button>
        </div>
    </>
  )
}

export default Slider;