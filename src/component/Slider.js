// import React, { use, useEffect, useState } from 'react'
// import './Slider.css' 
// import data from './data.json'
// const Slider = () => {
// const [next, setNext] = useState(0) 

//    function handleNext() {
//     setNext((previousvalue) => {
//       if(previousvalue === data.length - 1) {
//         return 0
//       } else {
//         return previousvalue + 1
//       } 
//     })

//     // if(next == data.length-1){
//     //   setNext(0)
//     // }else{
//     //   setNext(next+1)
//     // }
  
//    }
  

//   function handleprevious() {
//     if(next === 0){
//       setNext(data.length-1)
//     }else{
//       setNext(next-1)
//   }
// }
//   useEffect(() => {
//     setInterval(handleNext,1000) 
      

// }, [])  





//   return (  
//     <div className='container'>
//      <div className='left-btn'>
//         <button onClick={handleprevious}>{"<"}</button>
//      </div>
//        <img src={data[next].download_url} alt='image' />

//       <div className='right-btn'>
//         <button onClick={handleNext}>{">"}</button>
//       </div>
       
//     </div>
  
   
   
//   )
// }

// export default Slider
