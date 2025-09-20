import React, { use, useState } from 'react';
import Country from './Country/Country';
import './Countries.css'

const countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        const newVisistedCountries = [...visitedCountries, country];

        setVisitedCountries(newVisistedCountries)

    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    return (
        <div>
            <h1 className='text'>In the country: {countries.length}</h1>
            <h2 className='text'>Total Visited Country: {visitedCountries.length}</h2>
            <ol>
                {
                    visitedCountries.map(country => <li>
                        {country.name.common}
                    </li>)
                }
            </ol>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3} country={country}
                        handleVisitedCountries = {handleVisitedCountries}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default countries;