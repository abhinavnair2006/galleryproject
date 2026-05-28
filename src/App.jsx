import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
const App = () => {

  const [userdata, setuserData] = useState([])
  const [page, setpage] = useState(1)
  const getdata= async ()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`)
    setuserData(response.data)
  }
  useEffect(()=>{
    getdata()
  },[])

  function prev(){
    if(page > 1){
      
      setpage(page - 1)
      setuserData([])
    }
    
  }
  function next(){
    setuserData([])
    setpage(page + 1)
  }

  let printuserdata=<h1 className='text-xl font-bold text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>Loading.....</h1>
  if(userdata.length>0){
    printuserdata=userdata.map((elem,idx)=>{
      return <div key={idx}>
       <a href={elem.url} target="_blank" rel="noreferrer">
         <div className='h-40 w-44 bg-white overflow-hidden rounded-xl '> 
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
      </a>
      </div>
    })
  }
  return (
    <div className='text-white bg-black h-screen'>
      <div className='flex flex-wrap gap-4 p-4 '>
        {printuserdata}
      </div>
     <div className='flex justify-center items-center'>
      <button  style={{opacity: page <= 1 ? 0.5 : 1}} onClick={prev} className='bg-amber-500  cursor-pointer active:scale-95 rounded px-10 mt-4 ml-4 py-5'>prev</button>
      <h1 className='mx-4'>Page {page}</h1>
      <button onClick={next} className='bg-amber-500  cursor-pointer active:scale-95 rounded px-10 mt-4 ml-4 py-5'>next</button>
     </div>

    </div>
    
  )
}

export default App
