import { useState } from 'react';

export const Counter = () => {

    const [counter, setCounter] = useState(0);
    const incrementar = ( numero: number = 1 ):void =>{
        setCounter(counter + numero);
    }

    return (
        <div className="mt-5">
            <h3>Counter: useState</h3>
            <span>Valor: { counter }</span>
            <br />
            <button className="btn btn-outline-primary mt-2" onClick = {()=> incrementar() }>
                +1
            </button>
            <button className="btn btn-outline-primary mt-2" onClick = { ()=> incrementar(2) }>
                +2
            </button>
        </div>
    )

    // min 10:
    // Video: https://www.youtube.com/watch?v=m38MANQfjvo&list=PLCKuOXG0bPi26-eawizqyLOgM7j66H_4M&index=6
}