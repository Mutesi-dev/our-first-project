import React from 'react'

function Home() {
  return (
    < div className=' bg-amber-950'>
      <h1 className='text-5xl text-amber-400'> welcame to our world</h1>
      <p className='text-4xl text-amber-50'> where quality meets passion.</p>
      <p className='text-4xl text-amber-50'>
        we are committed to  delivering value,excellence, and trust in everthing we do.
        our mission is to create meaningful experiences through innovation,dedication, and integrity.
      </p>

      <p className='text-4xl text-amber-50'>
        With  a strong focus on quality and customer satisfaction,we strive to provide solution that make
        a real difference. every step we take is guided by professionalism,creativity, and a desire to exceed expections.
      </p>
      <p className='text-4xl text-amber-50'>
        Whether you are here to learn more about our services,explore new ideas, or partner with us, we are glad to have you.
        Together, we build growth, success, and lasting impact.
      </p>
      <table border={1} className='text-3xl text-center text-amber-900'>
        <tr>
          <th> Service</th><br />
          <th> Description</th><br />
          <th> Availability</th> <br />
        </tr>
        <tr>
          <td> web desgin</td><br />

          <td>   creating morden and responsible websites</td><br />

          <td>    available</td><br />
        </tr>
        <tr>
          <td> Consultation</td><br />

          <td> Professional guidance and support </td><br />

          <tr>    available</tr><br />
        </tr>

      </table>

    </div>
  )
}

export default Home