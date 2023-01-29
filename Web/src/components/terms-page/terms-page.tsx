import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Tab, Typography } from '@mui/material';
import React from 'react';
import {
	EDITS,
	IMPORTANT,
	TERMS_OF_COOPERATION,
	WORK_STAGES,
} from '../../constants';
import { TopMenu } from '../shared/top-menu';
import { InfoArticle } from './info-article';
import { PriceTabs } from './price-tabs';
import { CSSTransition } from 'react-transition-group';

export const TermsPage = () => {
	const [currentTab, setCurrentTab] = React.useState('0');

	return (
		<>
			<Box>
				<TopMenu currentPage={'Terms&Price'} />
			</Box>
			<CSSTransition
		appear={true}
		in={true}
		timeout={2000}
		classNames='my-node'
	>
      <Box display={'flex'} alignItems='center' flexDirection={'column'}>
			<TabContext value={currentTab}>
				<TabList
					onChange={(e, value) => setCurrentTab(value)}
					sx={{ borderBottom: '1px solid #aaaaaa' }}
				>
					<Tab
						label={'Terms'}
						value={'0'}
					></Tab>
					<Tab
						label={'Prices'}
						value={'1'}
					></Tab>
				</TabList>
				<TabPanel value='0'>
					<InfoArticle article={IMPORTANT} />
					<InfoArticle article={TERMS_OF_COOPERATION} />
					<InfoArticle article={WORK_STAGES} />
					<InfoArticle article={EDITS} />
				</TabPanel>
				<TabPanel value='1'>
					<Typography variant='h2'>Prices</Typography>
					<Box
						display={'flex'}
						justifyContent={'center'}
					>
						<PriceTabs />
					</Box>
				</TabPanel>
			</TabContext>
      </Box>
			</CSSTransition>
		</>
	);
};
