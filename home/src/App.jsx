import Navbar from './components/ui/Navbar'
import useLenis from "./hooks/useLenis";
import Hero from './components/ui/Hero'
import Applications from './components/ui/Applications'
import FAQ from './components/ui/FAQ'
import Footer from './components/ui/Footer'
import GetUpdate from './components/ui/GetUpdate'
import Experience from './components/ui/Experience'
import SoftwareShowcase from './components/ui/SoftwareShowcase'
import CustomerDisplay from './components/ui/CustomerDisplay.jsx'

export default function App() {
	useLenis();

	return (
		<div>
			<Navbar />

			{/* hero Section */}
			<Hero />

			{/* // Software showcase Section */}
			<SoftwareShowcase />

			{/* // Applications Section */}
			<Applications />

			{/* // Customer Display Section */}
			<CustomerDisplay />

			{/* Experience Section */}
			<Experience />

			{/* // Frequently asked questions Section */}
			<FAQ />

			{/* // Get Updates Section */}
			<GetUpdate />

			{/* // Footer Section */}
			<Footer />
		</div>
	)
  }

