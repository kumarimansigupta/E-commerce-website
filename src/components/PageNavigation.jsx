import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const PageNavigation = ({ title }) => {
  return (
    <Wrapper>
      <NavLink to="/">Home</NavLink> / {title}
    </Wrapper>
  );
};

const Wrapper = styled.section`
  height: 10rem;
  display: flex;
  align-items: center;
  font-size: 3.2rem;
  padding-left: 1.2rem;

  a {
    font-size: 3rem;
    text-decoration: none;
    color: inherit;
    margin-right: 0.5rem;
  }
`;

export default PageNavigation;
