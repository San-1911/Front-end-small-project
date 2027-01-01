function Contact() {
  return (
    <div className="max-w-[90%] lg:max-w-3xl mx-auto my-10 font-roboto">
      <form action="" className="w-full shadow-md p-4">
        <h1 className="text-center text-3xl font-bold">Contact Us</h1>
        <div className="mb-3">
          <label>
            name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            className="p-2 w-full border border-gray-200 ease-in-out"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-3">
          <label>
            phone <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            className="p-2 w-full border border-gray-200 ease-in-out"
            placeholder="Enter your phone number"
          />
        </div>
        <div className="mb-3">
          <label>
            message <span className="text-red-600">*</span>
          </label>
          <textarea
            type="text"
            className="p-2 w-full border border-gray-200 ease-in-out"
            placeholder="Type something"
          ></textarea>
        </div>
        <div className="justify-end flex">
            <button className="bg-black text-white py-1 px-5 rounded-md " type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Contact;
