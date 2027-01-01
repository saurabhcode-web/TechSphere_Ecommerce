  

  const CarouselRender = ({item}
  )=>{

    return(
    
        <div className="w-full shrink-0 h-[400px] relative font-poppins">
        <div className="w-full h-full overflow-hidden"><img className="w-full  h-full object-cover object-center " src={item.image} alt={item.title}/></div>
        <div className="absolute inset-0 flex flex-col p-8 bg-black/30 justify-center items-start">
        <h1 className="text-4xl p-2 font-semibold text-blue-200 md:text-6xl lg:text-7xl">{item.title}</h1>
        <p className="text-3xl p-2 font-medium text-white md:text-4xl lg:text-5xl">{item.description}</p>
        <button className="px-5 text-lg md:text-xl flex text-white items-center py-3 m-2 bg-blue-900 border-none rounded-4xl" >{item.buttonText}</button>
        </div>
       
      </div>
     
    )
  }
  export default CarouselRender