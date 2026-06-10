import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { HiStar } from "react-icons/hi2";

const Testimonials = () => {
  return (
    <div className="py-16 mx-auto max-w-7xl">
      <div className="flex items-center gap-8 py-14">
        <h1 className="bg-[#aff855] px-1 text-xl rounded-lg font-medium py-2">
          Testimonials
        </h1>
        <p className="text-sm max-w-sm">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
          about Our Digital Marketing Services
        </p>
      </div>
      <div className="bg-[#191a23] py-16 rounded-4xl w-full">
        <div className="flex items-center gap-10">
          <div>
            <div className="text-white text-sm max-w-2xl border border-[#aff855] p-8 rounded-3xl">
              "We have been working with Positivus for the past year and have
              seen a significant increase in website traffic and leads as a
              result of their efforts. The team is professional, responsive, and
              truly cares about the success of our business. We highly recommend
              Positivus to any company looking to grow their online presence."
            </div>
            <div className="px-8 py-4 text-taupe-50">
              <h2 className="inline-flex flex-col">
                <span className="text-[#aff855]">John Smith</span>
                <span className="text-sm">Marketing Director at XYZ Corp</span>
              </h2>
            </div>
          </div>
          <div>
            <div className="text-white text-sm max-w-2xl border border-[#aff855] p-8 rounded-3xl">
              "We have been working with Positivus for the past year and have
              seen a significant increase in website traffic and leads as a
              result of their efforts. The team is professional, responsive, and
              truly cares about the success of our business. We highly recommend
              Positivus to any company looking to grow their online presence."
            </div>
            <div className="px-8 py-4 text-taupe-50">
              <h2 className="inline-flex flex-col">
                <span className="text-[#aff855]">John Smith</span>
                <span className="text-sm">Marketing Director at XYZ Corp</span>
              </h2>
            </div>
          </div>
          <div>
            <div className="text-white text-sm max-w-2xl border border-[#aff855] p-8 rounded-3xl">
              "We have been working with Positivus for the past year and have
              seen a significant increase in website traffic and leads as a
              result of their efforts. The team is professional, responsive, and
              truly cares about the success of our business. We highly recommend
              Positivus to any company looking to grow their online presence."
            </div>
            <div className="px-8 py-4 text-taupe-50">
              <h2 className="inline-flex flex-col">
                <span className="text-[#aff855]">John Smith</span>
                <span className="text-sm">Marketing Director at XYZ Corp</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-18 pt-8">
          <div>
            <button className="text-gray-600 text-2xl">
              <HiArrowLeft />
            </button>
          </div>
          <div>
            <button>
              <HiStar className="text-[#aff855] text-2xl" />
            </button>
            <button>
              <HiStar className="text-[#fbfcfa] text-2xl" />
            </button>
             <button>
              <HiStar className="text-[#fbfcfa] text-2xl" />
            </button>
             <button>
              <HiStar className="text-[#fbfcfa] text-2xl" />
            </button>
          </div>
           <div>
            <button className="text-gray-50 text-2xl">
              <HiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
