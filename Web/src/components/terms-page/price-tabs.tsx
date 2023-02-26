import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Tab, Tabs, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { RETOUCH_TYPES } from '../../constants';

export const PriceTabs = () => {
	const [currentTab, setCurrentTab] = React.useState('0');

	const priceInfoRef = React.useRef(null);

	const theme = useTheme();
	const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

	const handleTabChange = (e, value) => {
		setCurrentTab(value);
	};

	// React.useEffect(() => {
	// 	priceInfoRef.current?.scrollIntoView({
	// 		behavior: 'smooth',
	// 	});
	// }, [currentTab]);

	const sortedRetouchTypes = RETOUCH_TYPES.sort((a, b) => a.order - b.order);

	const tabs = sortedRetouchTypes.map((retouch, index) => (
		<Tab
			key={index}
			label={retouch.name}
			value={String(index)}
		></Tab>
	));

	const tabPanels = sortedRetouchTypes.map((retouch, index) => (
		<TabPanel
			value={String(index)}
			key={index}
			sx={{
				width: '100%'
			}
			}
		>
			<Box
				display={'flex'}
				justifyContent='center'
			>
				<Box
					width='90%'
					display={'flex'}
					textAlign={'left'}
					flexDirection='column'
				>
					<Typography
						variant='h4'
						textAlign={'left'}
						fontWeight={'bold'}
					>
						Includes:
					</Typography>
					<ul>
						{retouch.unorderedList.map((i, index) => (
							<Typography
								key={index}
								variant='body2'
							>
								<li>{i}</li>
							</Typography>
						))}
					</ul>
					<hr
						color='black'
						style={{ width: '100%' }}
					/>
					<Typography
						variant='body2'
						align='center'
					>{`The cost of service is ${retouch.cost}${retouch.currency} per photo`}</Typography>
					<hr
						color='black'
						style={{ width: '100%' }}
					/>
					<Typography
						ref={priceInfoRef}
						variant='body2'
					>
						{retouch.suitableFor}
					</Typography>
				</Box>
			</Box>
		</TabPanel>
	));
	return (
		<>
			<Box
				display={'flex'}
				justifyContent={'center'}
				flexDirection='column'
				width={smallScreen ? '100%' : '65%'}
			>
				<TabContext value={currentTab}>
					<TabList
						onChange={handleTabChange}
						variant={'scrollable'}
						allowScrollButtonsMobile
						// selectionFollowsFocus
						scrollButtons='auto'
						// visibleScrollbar
						// variant={'scrollable'}
						// centered
						sx={{ borderBottom: '1px solid #aaaaaa'}}
					>
						{tabs}
					</TabList>
					{tabPanels}
				</TabContext>
			</Box>
		</>
	);
};
