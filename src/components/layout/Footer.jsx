import Logo from "/Logo.png";
import FacebookIcon from "/Social icon (1).png";
import LinkedInIcon from "/Social icon.png";
import TweeterIcon from "/Social icon (2).png";

export const Footer = () => {
  return (
    <div className="flex items-center justify-between pt-8 mx-auto max-w-7xl bg-[#191a23] mt-24 rounded-t-4xl px-8 text-white">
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
  );
};

export default Footer;
