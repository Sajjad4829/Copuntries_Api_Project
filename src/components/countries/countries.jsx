import React, { use } from 'react';

const countries = ({ Apipromise }) => {
    const countries = use(Apipromise);
    const country=countries.countries
    console.log(country);
    return (
        <div>
            <p>Total Countries {country.length}</p>
        </div>
    );
};

export default countries;