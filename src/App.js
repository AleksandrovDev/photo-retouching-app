import { HomePageTop } from './components/homepage/HomeTopPage';
import { HomePageAboutMe } from './components/homepage/HomePageAboutMe';
import { HomePagePortfolio } from './components/homepage/HomePagePortfolio';
import { ImageSlider } from './components/portfolio-page/ImageSlider';
import './App.css';
import TopMenu from './components/TopMenu';
import { Footer } from './components/Footer';

function App() {
	return (
		<div className='App'>
			<TopMenu />
			<HomePageTop />
			<HomePageAboutMe />
			<HomePagePortfolio />
			<Footer />
		</div>
	);
}

export default App;
