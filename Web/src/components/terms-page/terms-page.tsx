import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Tab } from '@mui/material';
import React from 'react';
import {
  EDITS,
  IMPORTANT,
  TERMS_OF_COOPERATION,
  WORK_STAGES,
} from '../../constants';
import { TopSection } from '../shared/top-section';
import { InfoArticle } from './info-article';
import { PriceTabs } from './price-tabs';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';

export const TermsPage = React.memo(() => {
  console.debug('Rendering terms page');
  const [currentTab, setCurrentTab] = React.useState('0');

  return (
    <>
      <Box>
        <TopSection currentPage={'Terms&Price'} />
      </Box>
      <WithFadeEffectOnAppearChildren>
        <Box
          display={'flex'}
          alignItems='center'
          flexDirection={'column'}
          // width={'70%'}
          
        >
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
            <TabPanel
              value='1'
              sx={{ width: '100%' }}
            >
              <Box
              // display={'flex'}
              // justifyContent={'center'}
              >
                <PriceTabs />
              </Box>
            </TabPanel>
          </TabContext>
        </Box>
      </WithFadeEffectOnAppearChildren>
    </>
  );
});
