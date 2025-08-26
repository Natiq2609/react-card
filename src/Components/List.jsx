import React from 'react';
import  data from '../db/data';  

const CarList = () => {
  return (
    <div className="car-list">
      {data.map((car) => (
        <div className="car-card" key={car.id}>
          <img src={car.img} alt={car.name} />
          <h2>{car.name}</h2>
          <p>Year:{car.year}</p>
          <p>Price:${car.price.toLocaleString()}</p>
          <p>Volume:{car.vol} л</p>
          <p>Run:{car.run.toLocaleString()} км</p>
        </div>
      ))}
    </div>
  );
};


export default CarList;