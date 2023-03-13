import { TabContext, TabList, TabPanel } from '@mui/lab';
import { Box, Tab, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { RETOUCH_TYPES } from '../../constants';

// TODO: Redesign prices, add examples at the beginning
export const PriceTabs = () => {
  console.debug('Rendering price tabs')
  const [currentTab, setCurrentTab] = React.useState('0');

  const theme = useTheme();
  const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleTabChange = (e, value) => {
    e.target.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });

    setCurrentTab(value);
  };

  const sortedRetouchTypes = RETOUCH_TYPES.sort((a, b) => a.order - b.order);

  const tabs = sortedRetouchTypes.map((retouch, index) => {
    return (
      <Tab
        key={index}
        label={retouch.name}
        value={String(index)}
      ></Tab>
    );
  });

  const tabPanels = sortedRetouchTypes.map((retouch, index) => (
    <TabPanel
      value={String(index)}
      key={index}
    >
      <Box
        display={'flex'}
        justifyContent='center'
      >
        <Box
          width={smallScreen ? '100%' : '70%'}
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
          <Typography variant='body2'>{retouch.suitableFor}</Typography>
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
      >
        <TabContext value={currentTab}>
          <Box
            width={'100%'}
            display='flex'
            justifyContent={'center'}
          >
            <TabList
              onChange={handleTabChange}
              sx={{
                borderBottom: '1px solid #aaaaaa',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              {tabs}
            </TabList>
          </Box>

          {tabPanels}
        </TabContext>
      </Box>
    </>
  );
};
