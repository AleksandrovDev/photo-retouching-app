import { Typography } from "@mui/material";
import React from "react";
import { ViewPortContainer } from "../ViewPortContainer";
import photo from '../../IMG_9042.JPG';

export function AboutMeSection() {
  return (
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
						
							<Typography variant="h1">About me</Typography>
							<Typography variant='body1'>
								leftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdsdfsFFFFFFFFF
							fsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdfleftsdfsdfsdfsdf</Typography>
					</div>
					<div
						className='RightSide'
						style={{ width: '100%' }}
					>
						<img
							alt="aboutMe"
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
  )
}