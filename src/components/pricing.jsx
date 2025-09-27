import React from 'react'

const pricing = () => {
     const pricingOptions = [
  {
    title: "Free",
    price: "$0",
    features: [
      "Private board sharing",
      "5 Gb Storage",
      "Web Analytics",
      "Private Mode",
    ],
  },
  {
    title: "Pro",
    price: "$10",
    features: [
      "Private board sharing",
      "10 Gb Storage",
      "Web Analytics (Advance)",
      "Private Mode",
    ],
  },
  {
    title: "Enterprise",
    price: "$200",
    features: [
      "Private board sharing",
      "Unlimited Storage",
      "High Performance Network",
      "Private Mode",
    ],
  },
];

  return (
    <div className='w-full py-8 md:py-16 px-4'>
       <div className='max-w-6xl mx-auto'>
           <h2 className='text-4xl sm:text-5xl md:text-6xl text-center'>
            Pricing
           </h2>
           <ul className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mx-auto'>
              {pricingOptions.map((item,index)=>{
                <li className='border rounded-md p-4'>
                   <h3>{item.title}</h3>
                </li>
              })}
           </ul>
       </div>
    </div>
  )
}

export default pricing