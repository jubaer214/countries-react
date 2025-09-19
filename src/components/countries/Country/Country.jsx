import React from 'react';
import './Country.css'

const Country = ({ country }) => {
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h2>Name: {country.name.common}</h2>
            <h4>Official Name: {country.name.official}</h4>
            <p>Population: {country.population.population}</p>
            <br /><br /><br />
        </div>
    );
};

export default Country;