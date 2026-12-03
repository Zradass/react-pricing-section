import { useState, useEffect } from 'react'
import './App.css'
import PriceCard from "./components/PriceCard.tsx";

type ArrayButtonsType = {
    text: string,
    label: string,
    id: string
}

type CardItemType = {
    HeadingOne: string;
    Price: string | number;
    Description: string | number;
    DOne: string | number;
    DTwo: string | number;
    DThree: string | number;
    DFour: string | number;
    DFive: string | number;
}

const ArrayButtons: ArrayButtonsType[] = [
    { text: 'Monthly', label: '', id: 'monthly' },
    { text: 'Yearly', label: 'save 35%', id: 'yearly' },
];

const CardsSubscribeArray: CardItemType  = [
    { HeadingOne: 'Individuals',
        id: 'Individuals',
        Price: 'Free',
        Description: "For your hobby projects",
        features: [
        'Free email alerts',
        '3-minute checks',
        'Automatic data enrichment',
        '10 monitors',
        'Up to 3 seats' ]
    },

    { HeadingOne: 'Teams ',
        id: 'Teams',
        Price: '$90',
        Description: "Great for small bussines",
        features: [
        'Unlimited phone calls',
        '30 second checks',
        'Single-user account',
        '20 monitors',
        'Up to 6 seats' ] },

    { HeadingOne: 'Organizations',
        id: 'Organizations',
        Price: '$120',
        Description: "Great for large businesses",
        features: [
        'Unlimited phone calls',
        '15 second checks',
        'Single-user account',
        '50 monitors',
        'Up to 10 seats'] },

    { HeadingOne: 'Enterprise',
        id: 'Enterprise',
        Price: 'Custom',
        Description: "For multiple teams",
        features: [
        "Everything in Organizations",
        'Up to 5 team members',
        '100 monitors',
        '15 status pages',
        '200+ integrations'] }
]

function App() {

    const [ActiveButton, setActiveButton] = useState<string>('monthly');


  return (
    <>
        <main className="font-sans">

            <section className="flex pt-10 flex-col items-center justify-center text-center gap-3">
     <h1 className="text-4xl font-medium">Simple Pricing</h1>
            <p>Choose the best plan for your needs</p>
            </section>



        <PriceCard
            ArrayButtons={ArrayButtons}
            CardItemType={CardItemType} // interface
            CardsSubscribeArray={CardsSubscribeArray}
        />

        </main>


    </>
  )
}

export default App
