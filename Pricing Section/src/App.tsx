import { useState, useEffect } from 'react'
import './App.css'
import {ArrayButtons} from "./data/plans.ts";
import {defaultPlans} from "./data/plans.ts";
import PriceCard from "./components/PriceCard.tsx";

type Theme = 'light' | 'dark';

const ThemeComponent: Theme = 'light';

function App() {


  return (
    <>
        <main className={`font-sans
        ${ThemeComponent === 'light' ? 'bg-white' : 'bg-black'}`}>

            <section className="flex pt-10 flex-col items-center justify-center text-center gap-3">
     <h1
         className={`text-4xl font-medium
         ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>Simple Pricing</h1>
            <p className={`${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>Choose the best plan for your needs</p>
            </section>



        <PriceCard
            ArrayButtons={ArrayButtons}
            defaultPlans={defaultPlans}
            ThemeComponent={ThemeComponent}
        />

        </main>


    </>
  )
}

export default App
