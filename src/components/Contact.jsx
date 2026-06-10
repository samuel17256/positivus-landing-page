const Contact = () => {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="flex items-center gap-8 py-14">
        <h1 className="bg-[#b9ff66] px-1 text-xl rounded-lg font-medium py-2">
          Contact Us
        </h1>
        <p className="text-sm max-w-sm">
          Connect with Us: Let's <br /> Discuss Your Digital Marketing Needs
        </p>
      </div>
      <div className="bg-gray-200 rounded-4xl px-8 py-18 relative">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
           <p className="bg-white px-3 py-3 border rounded-full">
            <span className="bg-[#b9ff66] px-3 py-1 rounded-full"></span>
           </p>
            <span>Say Hi</span>
          </div>
          <div className="flex items-center gap-6">
            <p className="bg-white px-6 py-6 border rounded-full">
           
           </p>
            <span>Get a Quote</span>
          </div>
        </div>
        <div>
          <form className="w-150">
            <div className="flex flex-col mt-2">
              <label htmlFor="name" className="text-lg">
                Name
              </label>
              <input
                type="text"
                placeholder="Name"
                className="border outline-0 px-8 py-3 rounded-2xl mt-2 bg-white"
              />
            </div>
            <div className="flex flex-col mt-2">
              <label htmlFor="email" className="text-lg">
                Email*
              </label>
              <input
                type="text"
                placeholder="Email"
                className="border outline-0 px-8 py-3 rounded-2xl mt-2 bg-white"
              />
            </div>
            <div className="flex flex-col mt-2">
              <label htmlFor="name">Name</label>
              <textarea
                placeholder="Name"
                className="border outline-0 px-8 py-3 rounded-2xl mt-2 bg-white"
              />
            </div>
            <button className="bg-[#191a23] px-6 py-4 rounded-lg text-white hover:bg-[#2d2e37] mt-4 w-full">
              Send message
            </button>
          </form>
          <div className="ml-10">
            <img src="./Illustration (6).png" alt=""  className="absolute -right-20 bottom-4 h-130"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
