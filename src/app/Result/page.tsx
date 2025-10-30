import React from 'react'

function page() {
  return (
    <div>
      <h1 className='text-center text-4xl text-[#044e83] font-extrabold mt-4 mb-10 '>Grand Entrance Exam Result</h1>
      <div>
      <div className="flex items-start justify-center min-h-screen bg-white pt-10">
  <form className="w-full max-w-md bg-white shadow-lg rounded-lg p-2 space-y-3 pl-5 pr-5">
    
    <fieldset>
      <legend className="text-lg font-semibold text-gray-500">Registration Number*</legend>
      <textarea
        className="w-full mt-1 pl-4 pr-2 pb-2 pt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-ellipsis"
        placeholder="Registration Number"
        required
      ></textarea>
    </fieldset>

    
    <fieldset>
      <legend className="text-lg font-semibold text-gray-500">CNIC or B-Form Number*</legend>
      <textarea
        className="w-full mt-1 border pl-4 pr-2 pb-2 pt-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-ellipsis"
        placeholder="CNIC or B-Form Number"
        required
      ></textarea>
    </fieldset>

    <div className="flex justify-center">
      <button
        type="submit"
        className="bg-blue-600 mt-10 text-white font-bold py-3 px-10 rounded-lg hover:bg-blue-700 transition duration-300"
      >
        GET RESULT
      </button>
    </div>
    
  </form>
</div>

      </div>
    </div>
    
  )
}

export default page
