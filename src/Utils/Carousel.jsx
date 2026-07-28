import { useState, useEffect } from "react";

const dataCard = [
    {

    }, 

    {

    }, 

    {

    }, 

    {

    }
]

function Carousel( {children, className} ){
    const [currentCard, setCurrent] = useState(0)
    const [isVisible, setVisible] = useState(false)
    const handleNext = () => { setCurrent((prev) => (prev + 1) % dataCard.length ) }
    const handlePrev = () => { setCurrent((prev) => (prev - 1 + dataCard.length) % dataCard.length ) }
}

export default Carousel