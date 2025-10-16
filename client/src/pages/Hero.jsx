
// // import React from 'react'

// // const Hero = () => {
// //   return (
// //     <div className='bg-gray-100 flex items-center justify-center min-h-screen px-4'>
// //       <form className='bg-white p-8 rounded-lg shadow-md w-full max-w-lg'>
// //       <h2 className='text-2xl font-bold text-center text-gray-800'>Form Data</h2>
// //       <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
// //         <input className='border border-blue-800 rounded-md px-4 py-2' type="text" placeholder='Enter ur name ' />
// //         <input className='border border-blue-800 rounded-md px-4 py-2' type="text" placeholder='Enter ur name ' />

// //       </div>
// //       <input className='border border-blue-800 w-full mt-2 rounded-md px-4 py-2' type="email" placeholder='Enter ur email' name="" id="" />
// //       </form>
      
// //     </div>
// //   )
// // }

// // export default Hero


// // // import React, { useReducer } from 'react'

// // // const Hero = () => {
// // //   const [state,dispatch]=useReducer(counter,{count:0})

// // //   function counter(state,action){
// // //     switch(action.type){
// // //       case "inc":{
// // //         return {count:state.count+1};
// // //       }
// // //       case "desc":{
// // //         return {count:state.count-1};
// // //       }
// // //     }
// // //   }
// // //   return (
// // //     <div>
// // //       <h1>{state.count}</h1>
// // //       <button onClick={()=>dispatch({type:"inc"})}>INC</button>
// // //       <button onClick={()=>dispatch({type:"desc"})}>DESC</button>
// // //     </div>
// // //   )
// // // }

// // // export default Hero


// // // import React from 'react'

// // // const Hero = () => {
// // //   return (
// // //     <div className='m-auto mt-50 ml-10'>
// // //       <form className='bg-white p-8 rounded-lg shadow-md w-full max-w-lg'>
// // //         <div>
// // //           <input className='border rounded  border-gray-400 ' type="text" placeholder='dlkfjs;dlkjfsa;lfdjs' name="" id="" />
// // //         </div>

// // //       </form>
      
// // //     </div>
// // //   )
// // // }

// // // export default Hero



// import React from 'react'

// const Hero = () => {
//   return (
//     <div className='gb-gray-100 items-center justify-center'>
//       <form className='bg-gray-100 p-8 shadow-md min-w-lg m-auto rounded mt-10 w-[600px] '>
//       <h1 className='text-center mb-4 text-2xl font-bold'>FormData</h1>
//     <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
//       <input className='border rounded border-gray-400 pl-1 px-4 py-2 w-full' type="text" placeholder='Enter your name here' name="" id="" />
//       <input className='border rounded border-gray-400 pl-1 w-full' type="text" placeholder='Enter your name here' name="" id="" />
//     </div>
//      <input className='border rounded border-gray-400 pl-1 w-full mt-4 py-3' type="text" placeholder='Enter your name here' name="" id="" />

//       </form>
//     </div>
//   )
// }

// export default Hero


import React from 'react'
import {Chart as ChartJS} from 'chart.js/auto'
import {Bar,Doughnut,Line } from 'react-chartjs-2'

const Hero = () => {
  return (
    <div className='w-full justify-center text-center  shadow-lg border min-h-lg grid grid-cols-2 p-8 md:grid-cols-3 gap-4 border-gray-100 rounded'>
      <div className="w-[300px] h-[300px] border shadow p-4  ">

       <Doughnut 
    data={{
      labels:["A","B","C"],
      datasets:[
        {
          label:'Revenue',
          data:[200,300,400],

        },
        {
          label:'Loss',
          data:[90,80,70],

        },
      ]
    }}
    />

      </div>
      <div className="w-[300px] h-[300px] border shadow p-4 ">

    <Bar 
    data={{
      labels:["A","B","C"],
      datasets:[
        {
          label:'Revenue',
          data:[200,300,400],

        },
        {
          label:'Loss',
          data:[90,80,70],

        },
      ]
    }}
    />




      </div>
      <div className="w-[300px] h-[300px] border shadow p-4 ">
        
         <Line 
    data={{
      labels:["A","B","C"],
      datasets:[
        {
          label:'Revenue',
          data:[200,300,400],

        },
        {
          label:'Loss',
          data:[90,80,70],

        },
      ]
    }}
    />
    
      </div>
      <div className="w-[300px] h-[300px] border shadow p-4 ">
        
         <Line 
        data={{
          labels:["A","B","C"],
          datasets:[{
            label:'Revenue',
            data:[100,300,500],
          },{
            label:'loss',
            data:[10,30,50],
          },
        ]
        }}
    />
    
      </div>
     
    </div>
  )
}

export default Hero
