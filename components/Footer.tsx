import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        <div>
          <h4 className="text-blue-900 font-bold mb-3">Certifications</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">AWS Solutions Architect</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Microsoft Azure</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Google Cloud</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">CompTIA Security+</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-blue-900 font-bold mb-3">Career Tracks</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Full Stack Developer</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Frontend Specialist</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">DevOps Engineer</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Cloud Architect</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-blue-900 font-bold mb-3">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">About Us</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Contact</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-blue-900 font-bold mb-3">Resources</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Blog</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Help Center</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="flex flex-col gap-2 items-start md:items-end">
          <h4 className="text-blue-900 font-bold mb-3">Follow Us</h4>
          <div className="flex gap-3 mt-1">
            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 text-xl"><FaFacebookF /></a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 text-xl"><FaTwitter /></a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 text-xl"><FaLinkedinIn /></a>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 text-xl"><FaGithub /></a>
          </div>
        </div>
      </div>
      <div className="text-center text-sm text-gray-400 py-4 border-t border-gray-200">
        &copy; 2025 TechZone. All rights reserved.
      </div>
    </footer>
  );
}
