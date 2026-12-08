import {useState} from "react";



export default function Buttons({
                                    ArrayButtons,
                                    ThemeComponent
                                }) {
    const [ActiveButton, setActiveButton] = useState<string>('monthly');
return (
<>
    <div className="flex items-center justify-center gap-6">
        {ArrayButtons.map((el) => (
            <button
                key={el.id}
                onClick={() => {
                    setActiveButton(el.id)
                }}
                className={`bg-none duration-400
                             ${ActiveButton === el.id ? 'rounded-full px-6 py-2.5 font-semibold shadow-md shadow-black/5 ring-1 ring-black/5' : ''}
                             ${ThemeComponent === 'light' ? `text-slate-950 ring-black/5` : 'text-slate-100 ring-white/90'}`}
            >{`${el.text} ${el.label}`}
            </button>
        ))}
    </div>
</>
)}