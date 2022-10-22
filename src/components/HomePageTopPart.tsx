import React, { useState } from 'react';
import TopMenu from './TopMenu';
import photo from '../IMG_0337.jpg';
import Button from '@mui/material/Button';
import { Typography } from '@mui/material';

export function HomePageTopPart() {
	return (
		<div className='TopPart' style={{display: 'flex', height: '100vh', overflow: 'hidden'}}>
			<div className='MainPicture' style={{ filter: 'brightness(80%)', width: '100%' }}>
				<img
					src={photo}
					style={{width: '100%'}}
				></img>
			</div>
      <div className='TextOnPicture'
					style={{
						position: 'absolute',
						margin: '30% 28%',
						width: '44%',
					}}
				>
					<Typography
						color={'white'}
						fontSize={'40px'}
					>
						Portreit retouch. Makeup retouch. Full body retouch.
					</Typography>
					<hr></hr>
					<Button style={{ backgroundColor: '#ffffff', color: 'black', whiteSpace: 'nowrap' }}>Order Retouch</Button>
				</div>
			<TopMenu />
		</div>
	);
}
