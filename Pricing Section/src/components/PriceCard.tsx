import {JSX, useState} from "react";
import {ArrayButtons, defaultPlans} from "../data/plans.ts";
import Button from "./Buttons.tsx";







export default function PriceCard({
                                      defaultPlans,
                                  }) {

return (
<>
    <Button
        ArrayButtons={ArrayButtons}
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto px-4 mt-10">
        {defaultPlans.map((el) => (
            <article
                key={el.id}
                className="border border-[#333] rounded-2xl w-full bg-white gap-6 flex flex-col justify-between p-4"
            >
                <div className="flex flex-col gap-4">
                    <h1 className="text-black text-left font-semibold">{el.title}</h1>
                    <strong className="text-black text-left font-semibold text-3xl">{el.price.monthly}</strong>
                    <h3 className="font-semibold text-sm">{el.description}</h3>
                    <ul className="flex flex-col gap-2">
                        {el.features.map((element, index) => (
                            <li key={index} className="flex items-center gap-2">
                                <img src="./src/assets/CheckBoxSvg.svg" alt="" className="size-5 rounded-2xl shrink-0"/>
                                <p className="font-semibold text-sm">{element}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <button className="font-semibold text-black cursor-pointer text-left flex justify-center">
                    Get Started <span className="font-semibold pl-2">→</span>
                </button>
            </article>
        ))}
    </div>
</>
)}