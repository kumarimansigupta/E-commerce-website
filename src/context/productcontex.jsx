import React, { useReducer, createContext, useContext, useEffect } from "react";
import axios from "axios";

// --- 1. Reducer Function ---
const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: true };
    case "MY_API_DATA":
      const featureProducts = action.payload.slice(0, 3);
      return {
        ...state,
        isLoading: false,
        products: action.payload,
        featureProducts,
      };
    case "API_ERROR":
      return { ...state, isLoading: false, isError: true };

    case "SET_SINGLE_LOADING":
      return { ...state, isSingleLoading: true };
    case "SET_SINGLE_PRODUCT":
      return { ...state, isSingleLoading: false, singleProduct: action.payload };
    case "SET_SINGLE_ERROR":
      return { ...state, isSingleLoading: false, isSingleError: true };

    default:
      return state;
  }
};

// --- 2. Context Creation ---
const AppContext = createContext();

// --- 3. Initial State ---
const initialState = {
  isLoading: false,
  isError: false,
  products: [],
  featureProducts: [],
  isSingleLoading: false,
  isSingleError: false,
  singleProduct: [], // ✅ initialize as an array
};

// --- 4. AppProvider Component ---
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  // const API = "https://api.pujakaitem.com/api/products";
  const API="https://fakestoreapi.com/products";
  const shuffleArray = (array) => {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const getProducts = async (url) => {
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await axios.get(url);
      const products = await res.data;
      const shuffledProducts = shuffleArray(products);
      dispatch({ type: "MY_API_DATA", payload: shuffledProducts });
    } catch (error) {
      dispatch({ type: "API_ERROR" });
    }
  };

  const getSingleProduct = async (url) => {
    dispatch({ type: "SET_SINGLE_LOADING" });
    try {
      const res = await axios.get(url);
      const singleProduct = await res.data;
      dispatch({ type: "SET_SINGLE_PRODUCT", payload: singleProduct }); // ✅ store array directly
    } catch (error) {
      dispatch({ type: "SET_SINGLE_ERROR" });
    }
  };

  useEffect(() => {
    getProducts(API);
  }, []);

  return (
    <AppContext.Provider value={{ ...state, getSingleProduct }}>
      {children}
    </AppContext.Provider>
  );
};

// --- 5. Custom Hook ---
const useProductContext = () => {
  return useContext(AppContext);
};

export { AppProvider, AppContext, useProductContext };
