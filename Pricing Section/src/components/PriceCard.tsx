import {JSX, useState} from "react";
import {ArrayButtons, defaultPlans} from "../data/plans.ts";
import Button from "./Buttons.tsx";







export default function PriceCard({
                                      defaultPlans,
                                      ThemeComponent
                                  }) {

return (
<>
    <Button
        ArrayButtons={ArrayButtons}
        ThemeComponent={ThemeComponent}
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto px-4 mt-10">
        {defaultPlans.map((el) => (
            <article
                key={el.id}
                className={`w-full gap-6 flex flex-col justify-between p-4
                ${ThemeComponent === 'light' ? 'border border-[#333] rounded-2xl bg-white' : 'border border-[#999] rounded-2xl bg-black' }`}
            >
                <div className="flex flex-col gap-4">
                    <h1 className={`text-left font-semibold
                    ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>{el.title}</h1>
                    <strong className={`text-black text-left font-semibold text-3xl
                    ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>{el.price.monthly}</strong>
                    <h3 className={`font-semibold text-sm
                    ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>{el.description}</h3>
                    <ul className="flex flex-col gap-2">
                        {el.features.map((element, index) => (
                            <li key={index} className="flex items-center gap-2">

                                <img src={`${ThemeComponent === 'dark' ?  "./src/assets/CheckBoxSvgLight.svg" : "./src/assets/CheckBoxSvgBlack.svg"}`} alt="" className="size-5 rounded-2xl shrink-0"/>
                                <p className={`font-semibold text-sm
                                ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>{element}</p>

                            </li>
                        ))}
                    </ul>
                </div>

                <button className={`font-semibold cursor-pointer text-left flex justify-center
                ${ThemeComponent === 'light' ? 'text-black' : 'text-white'}`}>
                    Get Started <span className="font-semibold pl-2">→</span>
                </button>
            </article>
        ))}
    </div>
</>
)}