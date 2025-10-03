import React from 'react'
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {Button} from "../styles/Button";
const HeroSection = ({myData}) => {
  
  const {name}=myData;
  
  return <Wrapper>
    <div className='container'>
        <div className='grid grid-two-column'>
            <div className='hero-section-data'>
                <p className='intro-data'>Welcome to</p>
                <h1>{name}</h1>
                <p>Welcome to FlipZone , your ultimate online shopping destination where convenience meets variety. 
                Discover a wide range of products from fashion, electronics, and home essentials to beauty, groceries,
                and more — all at unbeatable prices. With secure payments, fast delivery, and easy returns, we make shopping 
                simple, safe, and enjoyable.Explore our latest collections, grab exclusive deals, and experience hassle-free
                shopping from the comfort of your home.</p>
                <NavLink>
                    <Button>Shop Now</Button>
                </NavLink>
            </div>
            {/*oue HomePage Image */}
            <div className='hero-section-image'>
              <figure>
                <img src="images/hero.jpg" alt="hero-section-image" className='img-style'></img>
              </figure>
            </div>
        </div>
    </div>
  </Wrapper>
};

const Wrapper=styled.section`
padding: 12rem 0;


.hero-section-data{
  p{
     margin:2rem 0;
  }
  h1{
    text-transform:capitalize;
    font-weight:bold;
  }
  .intro-data{
    margin-bottom:0;
  }
}
.hero-section-image{
  width:100%;
  height:auto;
  display:flex;
  justify-content:center;
  align-item:center;
}
figure{
  position:relative;

&::after {
  content:"";
  width:60%;
  height:80%;
  background-color:rrgba(81,56,238,0.4);
  position:absolute;
  left:50%;
  top=-5rem;
  z-index:-1;
}
}
.img-style{
  width:100%;
  height:auto
}`;
export default HeroSection
