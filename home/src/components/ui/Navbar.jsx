import { useState } from 'react'
import logo from '../../assets/erplogo.jpg'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	return (
		<>
			{/* Desktop Pill Navbar */}
			<nav className="fixed top-2 left-1/2 -translate-x-1/2 z-50 bg-white/95 backdrop-blur-md border-2 border-gray-200 rounded-full shadow-sm hidden md:block max-w-7xl w-full mx-4">
				<div className="px-8 w-full">
					<div className="flex items-center space-x-10 justify-between  w-full h-16 ">
						{/* Logo - Far Left */}
						<div className="flex items-center space-x-2 cursor-pointer">
							<img src={logo} alt="ERPXpand" className="w-8 h-8 rounded-sm" />
							<span className="text-xl font-bold text-black">ERPXpand</span>
						</div>

						{/* Center Navigation - Properly arranged */}
						<div className="flex items-center space-x-4">
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Apps
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Hospitality
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Pricing
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Helpdesk
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Contact
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								About
							</span>
							<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer px-3 py-2 rounded-md hover:bg-gray-50">
								Blog
							</span>
						</div>

						{/* Right Actions - Far Right */}
						<div className="flex items-center space-x-2">
							<button className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-all duration-200 ease-out transform hover:-translate-y-0.5 cursor-pointer will-change-transform">
								Login
							</button>
							<button className="bg-gradient-to-r from-[#6e60fe] to-[#5a4fcf] text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-[#6e60fe]/25 transition-all duration-200 ease-out transform hover:-translate-y-0.5 cursor-pointer will-change-transform">
								Request Demo
							</button>
						</div>
					</div>
				</div>
			</nav>

			{/* Mobile Full-Width Navbar */}
			<nav className="relative bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm md:hidden">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						{/* Logo */}
						<div className="flex items-center space-x-2 cursor-pointer">
							<img src={logo} alt="ERPXpand" className="w-8 h-8 rounded-sm" />
							<span className="text-xl font-bold text-black">ERPXpand</span>
						</div>

						{/* Mobile menu button */}
						<div>
							<button
								onClick={toggleMobileMenu}
								className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 p-2"
							>
								{isMobileMenuOpen ? (
									<X className="w-6 h-6" />
								) : (
									<Menu className="w-6 h-6" />
								)}
							</button>
						</div>
					</div>

					{/* Mobile Navigation Menu */}
					{isMobileMenuOpen && (
						<div className=" border-t border-gray-200 py-4">
							<div className="flex flex-col space-y-4">
								{/* Mobile Navigation Links */}
								<div className="flex flex-col space-y-3">
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Apps
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Hospitality
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Pricing
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Helpdesk
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Contact Us
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										About
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Blog
									</span>
									<span className="text-gray-700 hover:text-[#6e60fe] transition-colors duration-200 font-medium cursor-pointer py-2">
										Login
									</span>
								</div>

								{/* Mobile CTA Button */}
								<button className="bg-gradient-to-r from-[#6e60fe] to-[#5a4fcf] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#6e60fe]/25 transition-all duration-200 ease-out w-full will-change-transform">
									Request Demo
								</button>
							</div>
						</div>
					)}
				</div>
			</nav>
		</>
	)
}
