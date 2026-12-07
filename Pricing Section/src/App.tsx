import { useState, useEffect } from 'react'
import './App.css'
import {ArrayButtons} from "./data/plans.ts";
import {defaultPlans} from "./data/plans.ts";
import PriceCard from "./components/PriceCard.tsx";






function App() {


  return (
    <>
        <main className="font-sans">

            <section className="flex pt-10 flex-col items-center justify-center text-center gap-3">
     <h1 className="text-4xl font-medium">Simple Pricing</h1>
            <p>Choose the best plan for your needs</p>
            </section>



        <PriceCard
            ArrayButtons={ArrayButtons}
            defaultPlans={defaultPlans}
        />

        </main>


    </>
  )
}

export default App
