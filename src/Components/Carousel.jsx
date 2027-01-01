import CarouselRender from "./CarouselRender.jsx"
import CarouselData from "./CarouselData.js"
import { useEffect, useRef, useState } from "react"
const Carousel = ()=>{
  const [CurrrentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);


const NextButton = ()=>{
setCurrentIndex((prev)=>{
  if(prev < CarouselData.length - 1){
    return prev + 1
  }
  return prev;
});
};
const PriviousButton = ()=>{
if(CurrrentIndex > 0){
  setCurrentIndex(CurrrentIndex - 1)
}
}
useEffect(()=>{
   const timer = setInterval(()=>{
    NextButton()
  },3000)
  return  ()=> clearInterval(timer)
},[])
  return(
    <>
    




<div className="w-full overflow-hidden relative"

onTouchStart={(e)=>{
  touchStartX.current = e.touches[0].clientX;
}}
onTouchEnd={(e)=>{
  let touchEndX = e.changedTouches[0].clientX;
  let difference = touchStartX.current - touchEndX;
  if(difference > 50){
    NextButton();
  }else if(difference < -50){
    PriviousButton()
  }
}}
>

  <div
    className="flex shrink-0 transition-transform duration-500 ease-in-out"
    style={{
      transform: `translateX(-${CurrrentIndex * 100}%)`
    }}
  >
    {CarouselData.map((item) => (
      <CarouselRender
        key={item.id}
        item={item}
      />
    ))}
  </div>
  <button className="absolute top-50 right-0 p-2 md:p-3" onClick={NextButton}><i className="ri-arrow-right-s-line p-2 md:p-3 bg-white rounded-4xl font-bold text-lg"></i></button>
  <button className="absolute top-50 left-0 p-2 md:3" onClick={PriviousButton}><i className="ri-arrow-left-s-line p-2 md:p-3 bg-white rounded-4xl font-bold text-lg"></i></button>
</div>
<div className="flex h-4 w-full justify-center items-center gap-2">
{CarouselData.map((item, index)=>(
  <button
  className={`w-3 h-3 rounded-full ${index === CurrrentIndex
    ? "bg-blue-600"
    : "bg-gray-300"}`}
  key={item.id}
  onClick={()=> setCurrentIndex(index)}
  >
  
  </button>
))}
</div>
</>
  )
}
export default Carousel