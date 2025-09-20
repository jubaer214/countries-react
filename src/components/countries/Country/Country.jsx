import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries }) => {
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // if (visited) {
        //     setVisited(false);
        // }
        // else {
        //     setVisited(true)
        // }

        // ------2nd system--------
        // setVisited(visited ? false : true)

        setVisited(!visited)
        handleVisitedCountries(country)
    }

    return (
        <div className={`country ${visited && 'visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h2>Name: {country.name.common}</h2>
            <h4>Official Name: {country.name.official}</h4>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 3000 ? "Country is big" : "country is small"}</p>
            <button onClick={handleVisited}>{visited ? 'visited' : 'not visisted'}</button>
        </div>
    );
};

export default Country;