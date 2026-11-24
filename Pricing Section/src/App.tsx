import { useState, useEffect } from 'react'
import './App.css'

type ArrayButtonsType = {
    text: string,
    label: string,
}

const ArrayButtons: ArrayButtonsType[] = [
    { text: 'Monthly', label: '' },
    { text: 'Yearly', label: 'save 35%' }
];

function App() {


  return (
    <>
        <main className="font-sans">

            <section className="flex pt-10 flex-col items-center justify-center text-center gap-3">
     <h1 className="text-4xl font-medium">Simple Pricing</h1>
            <p>Choose the best plan for your needs</p>
            </section>

            <div className="flex items-center justify-center gap-3">
                {ArrayButtons.map((el, i) => (
                    <button key={i}
                            className="bg-none border border-black/50"
                    >{`${el.text} ${el.label}`}
                    </button>
                ))}
            </div>
        </main>


    </>
  )
}

export default App
