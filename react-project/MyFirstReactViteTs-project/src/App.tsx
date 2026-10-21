
import { Suspense } from "react";
import "./App.css";
import type { CountryType } from "./type";
import Countries from './components/Countries/Countries';

// Step 1: Create and execute the promise ONCE outside the component
// const countriesPromise = async (): Promise<CountryType[]> => {
const fetchCountries = async (): Promise<CountryType[]> => {
const res = await fetch('https://openapi.programming-hero.com/api/all');
const data = await res.json();
return data.countries || data || [];
};

// Execute the promise once so its reference remains stable across renders
const countriesPromise = fetchCountries();

function App() {
  return (
    <>
      <h1>World on the GO....</h1>
      <Suspense fallback={<div>Nadir Loading...</div>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App;


