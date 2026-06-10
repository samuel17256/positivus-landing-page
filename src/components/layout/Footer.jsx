import Logo from "/Logo.png";
import FacebookIcon from "/Social icon (1).png";
import LinkedInIcon from "/Social icon.png";
import TweeterIcon from "/Social icon (2).png";

export const Footer = () => {
  return (
    <div className="mx-auto max-w-7xl bg-[#191a23] mt-24 rounded-t-4xl">
      <div className="flex items-center justify-between pt-8 px-8 text-white">
        <div>
          <img src={Logo} alt="logo" />
        </div>
        <nav className="flex items-center gap-16">
          <ul className="flex gap-10">
            <li>About Us</li>
            <li>Services</li>
            <li>Use Cases</li>
            <li>Pricing</li>
            <li>Blog</li>
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <img src={TweeterIcon} alt="Tweeter" />
          <img src={LinkedInIcon} alt="LinkedIn" />
          <img src={FacebookIcon} alt="Facebook" />
        </div>
      </div>
      <div className="flex items-center justify-between py-10 px-8 border-b border-b-gray-100">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="bg-[#b9ff66] p-1 rounded-lg">Contact Us:</h2>
          </div>
          <p className="text-gray-100 font-light">
            <span>Email: info@positivus.com</span>
          </p>
          <p className="text-gray-100 font-light">
            <span>Phone: 665-444-0000</span>
          </p>
          <p className="text-gray-100 inline-flex flex-col gap-2 font-light">
            <span>Address: 1234 Main St</span>
            <span>Moonstone City, Stardust State 12345</span>
          </p>
        </div>
        <div className="flex items-center gap-8 bg-[#2d2e37] rounded-xl px-18 py-6 h-50">
          <div>
            <input type="text" placeholder="Email" className="px-10 py-4 outline-0 text-gray-100 border rounded-lg font-light" />
          </div>
          <button className="bg-[#b9ff66] px-6 py-4 rounded-lg font-light">
            Subscribe to news
          </button>
        </div>
      </div>
      <div className="text-white py-10 text-center">
        <p>&copy;2023 Positivus. All rights reserved.</p>
      </div>
    </div>
  )
};

export default Footer;
