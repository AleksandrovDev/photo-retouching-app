import { Typography } from "@mui/material";
import React from "react";
import { ViewPortContainer } from "../viewport-container";

export function Footer() {
  return (
    <ViewPortContainer backGroundColor={'secondary'}>
				<div
					className='TextOnPicture'
					style={{
						position: 'absolute',
						margin: '2% 28%',
						width: '44%',
					}}
				>
					<Typography
					variant="h1"
						color={'white'}
						fontSize={'40px'}
						fontFamily={'futura-pt'}
						letterSpacing={'0.4em'}
						textAlign={'center'}
					>
						Follow
					</Typography>
				</div>
			</ViewPortContainer>
  )
}