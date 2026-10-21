import type { CountryType } from '../../type';
import { useState } from 'react';
import './Country.css';

export interface CountryProps {
    country: CountryType;
    handleVisitedCountry: (country: CountryType) => void;
}

export default function Country({ country, handleVisitedCountry }: CountryProps) {
  const [Visited, setVisited] = useState<boolean>(false);
   
  const handleVisited = ()  => {
    setVisited(!Visited)
    handleVisitedCountry(country);
    // if(Visited){
    //   setVisited(false);
    // }else{
    //   setVisited(true);
    // }
  
  }

  return (
    <div className={`country ${Visited ? 'country-visited' : ''}` }>
        <h2>Country: {country.name.common}</h2>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <p className={`${Visited && 'population-known'}`}>Population: </p>
        <p>Capital: </p>
        <button onClick={handleVisited}>
          {Visited ? 'Visited' : 'Visit'}
          </button>
    </div>
  )
}

