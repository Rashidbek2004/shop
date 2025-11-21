import React, { useState } from "react";

import "./App.css";
import {
  FaAngleDown,
  FaAngleRight,
  FaRegStar,
  FaRegStarHalf,
  FaRegUserCircle,
} from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { LuShoppingCart } from "react-icons/lu";
import { BiMoon } from "react-icons/bi";

const App = () => {
  const [count, setcount] = useState(1);
  const [mainImage, setMainimg] = useState("/imgs/image 1.png");
  const [darkMode, setDarkMode] = useState(false);
  const [mainModal, setmainModal] = useState(false);
  return (
    <div className={darkMode ? `night active` : `night`}>
      <header>
        <nav>
          <div className="container">
            <div className="write">
              <h5>
                Sign up and get 20% off to your first order.{" "}
                <span>Sign Up Now</span>
              </h5>
            </div>
          </div>
        </nav>

        <div className="hero">
          <div className={mainModal ? `modal active` : `modal`}>
            <div className="exit" onClick={(e)=>{
              e.preventDefault()
              setmainModal(!true)
            }}>  <span>X</span> </div>
            <h1 className="flex">
              <div className="icon">
                <FaRegUserCircle />
              </div>
              <div className="user">Profile</div>
            </h1>
            <h1 className="flex1">
              <div className="icon1">
                <BiMoon />
              </div>
              <div
                className="users"
                onClick={(e) => {
                  e.preventDefault();
                  setDarkMode(!darkMode);
                }}
              >
                Dark
              </div>
            </h1>
          </div>
          <div className="container">
            <div className="logo">
              <img src="/imgs/SHOP.CO.png" alt="" />
            </div>
            <ul>
              <select name="" id="">
                <option value="">
                  Shop
                  <FaAngleDown />
                </option>
              </select>

              <li>
                <a href="">On Sale</a>
              </li>
              <li>
                <a href="">New Arrivals</a>
              </li>

              <li>
                <a href="">Brands</a>
              </li>
            </ul>

            <form action="">
              <div className="search">
                <IoSearch />
              </div>
              <input type="text" placeholder="Search for products..." />
            </form>

            <div className="icons">
              <div className="icon">
                <LuShoppingCart className="gray" />
              </div>
              <div
                className="icon"
                onClick={() => {
                  setmainModal(true);
                }}
              >
                <FaRegUserCircle className="gray" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="sectionOne">
          <div className="container">
            <div className="homes">
              <ul className="links">
                <li>
                  <a href="">Home </a>
                  <FaAngleRight className="red" />
                </li>
                <li>
                  <a href="">Shop</a>
                  <FaAngleRight className="red" />
                </li>
                <li>
                  <a href="">Men</a>
                  <FaAngleRight className="red" />
                </li>
                <li>
                  <a href="">T-shirt</a>
                </li>
              </ul>
            </div>

            <div className="cards">
              <div className="card">
                <div className="images">
                  <div className="image">
                    <img
                      onClick={() => {
                        setMainimg("/imgs/image 2.png");
                      }}
                      src="/imgs/image 2.png"
                      alt=""
                    />
                  </div>
                  <div className="image">
                    <img
                      onClick={() => {
                        setMainimg("/imgs/image 5.png");
                      }}
                      src="/imgs/image 5.png"
                      alt=""
                    />
                  </div>
                  <div className="image">
                    <img
                      onClick={() => {
                        setMainimg("/imgs/image 6.png");
                      }}
                      src="/imgs/image 6.png"
                      alt=""
                    />
                  </div>
                </div>
                <div className="photos">
                  <img src={mainImage} alt="" />
                </div>
              </div>

              <div className="card1">
                <div className="shirt">
                  <h1>One Life Graphic T-shirt</h1>
                  <span className="yellow">
                    <FaRegStar className="pink" />
                    <FaRegStar className="pink" />
                    <FaRegStar className="pink" />
                    <FaRegStar className="pink" />
                    <FaRegStar className="pink" />
                    <FaRegStar className="pink" />{" "}
                    <FaRegStarHalf className="pink" />
                    <div className="row">
                      <span>4.5/5</span>
                    </div>
                  </span>{" "}
                </div>
                <div className="spans">
                  <span>${count * 260}</span>
                  <span className="price">$300</span>
                  <div className="discount">
                    <span>-40%</span>
                  </div>
                </div>
                <div className="lorem">
                  <p>
                    This graphic t-shirt which is perfect for any occasion.
                    Crafted from a soft and breathable fabric, it offers
                    superior comfort and style.
                  </p>
                  <hr />
                  <div className="select">
                    <h5>Select Colors</h5>
                  </div>
                  <div className="inputs">
                    <div className="tru">
                      <input className="one" type="checkbox" />
                    </div>
                    <div className="false">
                      <input className="two" type="checkbox" />
                    </div>
                    <div className="const">
                      <input className="three" type="checkbox" />
                    </div>
                  </div>
                </div>
                <hr />
                <div className="Choose">
                  <h5>Choose Size</h5>
                </div>
                <div className="sizeBtn">
                  <div className="btn">
                    <button>Small</button>
                  </div>{" "}
                  <div className="btn">
                    <button>Medium</button>
                  </div>{" "}
                  <div className="btn">
                    <button>Large</button>
                  </div>{" "}
                  <div className="btn">
                    <button>X-Large</button>
                  </div>
                </div>

                <div className="addCart">
                  <div className="count">
                    <button
                      onClick={() => {
                        if (count > 1) {
                          setcount(count - 1);
                        }
                      }}
                    >
                      -
                    </button>
                    <span>{count}</span>
                    <button
                      onClick={() => {
                        setcount(count + 1);
                      }}
                    >
                      +
                    </button>
                  </div>
                  <div className="count">
                    <button className="add">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
