import photo from './IMG_9042.JPG';
import mainPicture from './IMG_0337.jpg';
import portfolioPicture from './IMG_9091.JPG';
import { Button, Typography } from '@mui/material';

import './App.css';
import { ViewPortContainer } from './components/ViewPortContainer';
import TopMenu from './components/TopMenu';

function App() {
	return (
		<div className='App'>
			<TopMenu />
			<ViewPortContainer picture={mainPicture}>
				<div
					className='TextOnPicture'
					style={{
						position: 'absolute',
						margin: '30% 28%',
						width: '44%',
					}}
				>
					<Typography
						variant='h1'
						sx={{
							textShadow: '0px 0px 10px #C69660',
						}}
					>
						Portreit retouch Makeup retouch Full body retouch
					</Typography>
					<hr></hr>
					<Button
						style={{
							backgroundColor: '#000000aa',
							whiteSpace: 'nowrap',
							boxShadow: '0px 0px 10px grey',
						}}
					>
						Order Retouch
					</Button>
				</div>
			</ViewPortContainer>

			<ViewPortContainer>
				<div
					className='ContainerContent'
					style={{
						position: 'absolute',
						margin: '0% 10%',
						width: '80%',
						display: 'flex',
					}}
				>
					<div
						className='LeftSide'
						style={{
							marginRight: '1%',
							width: '80%',
							color: '#C69660',
							overflowWrap: 'break-word',
							hyphens: 'auto',
							display: 'flex',
							flexDirection: 'column',
							marginTop: '10%',
						}}
					>
						<Typography
							color='secondary'
						>
							<h1>About me</h1>
							leftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdsdfsFFFFFFFFF
							<p>fsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdf</p>
						</Typography>
					</div>
					<div
						className='RightSide'
						style={{ width: '100%' }}
					>
						<img
							src={photo}
							style={{
								width: '60%',
								objectFit: 'fill',
								overflow: 'hidden',
								boxShadow: '3px 3px 10px grey',
								marginTop: '10%',
							}}
						></img>
					</div>
				</div>
			</ViewPortContainer>

			<ViewPortContainer picture={portfolioPicture}>
				<div
					className='TextOnPicture'
					style={{
						position: 'absolute',
						margin: '2% 28%',
						width: '44%',
					}}
				>
					<Typography
						color={'white'}
						fontSize={'40px'}
						fontFamily={'futura-pt'}
						letterSpacing={'0.4em'}
					>
						Portfolio
					</Typography>
				</div>
			</ViewPortContainer>

			<ViewPortContainer backGroundColor={'black'}>
				<div
					className='TextOnPicture'
					style={{
						position: 'absolute',
						margin: '2% 28%',
						width: '44%',
					}}
				>
					<Typography
						color={'white'}
						fontSize={'40px'}
						fontFamily={'futura-pt'}
						letterSpacing={'0.4em'}
					>
						Follow
					</Typography>
				</div>
			</ViewPortContainer>
		</div>
	);
}

export default App;
