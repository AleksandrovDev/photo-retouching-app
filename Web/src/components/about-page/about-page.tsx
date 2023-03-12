import { Box, Container, Stack, Typography } from '@mui/material';
import React from 'react';
import { Footer } from '../shared/footer';
import { TopSection } from '../shared/top-section';
import photo from '../../media/pictures/IMG_9042.JPG';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';
import { ABOUT_ME_TEXT_PARTS } from '../../constants';

// Add typing text animation

export const AboutPage = () => {
  const textRef = React.useRef(null);
  // const [counter, setCounter] = React.useState(0);
  console.log(textRef.current?.innerHTML);
  // (textRef.current as Element).innerHTML = 'asdasdasd';

  const text = ABOUT_ME_TEXT_PARTS.join('');

  React.useEffect(() => {
    let counter = 0;
    const intervalId = setInterval(() => {
      textRef.current.innerHTML += ABOUT_ME_TEXT_PARTS[counter];
      counter++;
      if (counter > ABOUT_ME_TEXT_PARTS.length - 1) {
        clearInterval(intervalId);
      }
    }, 200);
  }, []);

  // React.useEffect(() => {
  //   let counter = 0;
  //   const intervalId = setInterval(() => {
  //     textRef.current.innerHTML += text.slice(counter, counter + 2);
  //     counter += 2;
  //     if (counter > text.length - 1) {
  //       clearInterval(intervalId);
  //     }
  //   }, 10);
  // });

  return (
    <>
      <Box>
        <TopSection currentPage='About' />
      </Box>
      <WithFadeEffectOnAppearChildren>
        <Container>
          <Typography variant='h1'>About Me</Typography>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            color={'secondary.main'}
            justifyContent={'space-between'}
            alignItems={'center'}
            width={{ xs: '100%', md: '100%' }}
            height={'80%'}
            // padding={{ md: '1% 1%' }}
            display='flex'
            textAlign={'center'}
          >
            <Box
              width={{ xs: '100%', md: '50%' }}
              height={'10%'}
							// position='relative'
							// top={}
            >
              <img
                alt='aboutMe'
                src={photo}
                style={{
                  width: '50%',
                  height: '100%',
                  objectFit: 'fill',
                  objectPosition: 'top',
                  overflow: 'hidden',
                  boxShadow: '3px 3px 10px grey',
                }}
              ></img>
            </Box>
            <Box
              // ref={textRef}
              width={{ xs: '90%', md: '80%' }}
              margin={'5% 0%'}
              style={{
                marginRight: '1%',
                overflowWrap: 'break-word',
                hyphens: 'auto',
              }}
            >
              <Typography
                ref={textRef}
                variant='body1'
                fontSize={'1rem'}
                align='left'
              >
                {/* Welcome to my website. Here you can find portfolio and
                information about cooperation and prices.
                <br />
                <br />
                My name is Aleksandrova Ekaterina, I am retoucher. I studied at
                the retouching school of Valeria Yaskova at the basic level of
                retouching and an advanced level of High-end beauty retouching.
                <br />
                <br />
                I do retouching of portraits, full-length and half-length
                photos, commercial and personal filming, as well as simpler
                tasks. Just write to me and we will discuss all the details.
                <br />
                <br />
                How do I came to retouch? Since this is no such discipline at
                the university, I don't get to it right away. I have always
                aspired to a creative profession, because I don't have a
                mathematical mindset. I often do photography. Arranged photo
                shoots with friends, tried to process these photos using
                different lessons on the youtube, and also tried to do food
                photos because I love to cook.
                <br />
                <br />
                But it became clear that these lessons are not enough, they are
                not structural, not fundamental, you don't know what to look for
                exactly. All this was like a hobby. Therefore, I wanted to take
                courses, get support and feedback, gain knowledge about the
                profession. */}
              </Typography>
            </Box>
          </Stack>
        </Container>
      </WithFadeEffectOnAppearChildren>
      <Footer darkBackground={false} />
    </>
  );
};
