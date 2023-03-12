import { Box, Container, Stack, Typography } from '@mui/material';
import React from 'react';
import { Footer } from '../shared/footer';
import { TopSection } from '../shared/top-section';
import photo from '../../media/pictures/IMG_9042.JPG';
import { WithFadeEffectOnAppearChildren } from '../shared/HOCs/with-fade-effect-on-appear';

export const AboutPage = () => {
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
						padding={{ md: '5% 1%' }}
						display='flex'
						textAlign={'center'}
					>
						<Box
							width={{ xs: '100%', md: '50%' }}
							height={'10%'}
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
							width={{ xs: '90%', md: '80%' }}
							margin={'5% 0%'}
							style={{
								marginRight: '1%',
								overflowWrap: 'break-word',
								hyphens: 'auto',
							}}
						>
							<Typography
								variant='body1'
								fontSize={'1rem'}
							>
								Добро пожаловать на мой сайт. Тут вы можете найти портфолио, все
								о сотрудничестве и цены. Меня зовут Александрова Екатерина, я
								ретушер. Училась в школе ретуши Валерии Яськовой на базовом
								уровне ретуши и продвинутом уровне по High-end beauty ретуши.
								Делаю ретушь портретов, ростовых и полуростовых фотографий
								коммерческих и персональных съемок, а также более простые
								задачи. Просто напишите мне и мы обсудим все детали) Как я
								пришла к ретуши? Так как в университете этому не учат, то пришла
								я к этому не сразу. Я всегда стремилась к творческой профессии,
								у меня не математический склад ума. Часто фотографировала.
								Устраивали фотосессии с подругами, пыталась обрабатывать эти
								фото по урокам на youtube, а также пробовала сама делать
								фуд-фотографии, так как люблю готовить. Но стало понятно, что
								недостаточно этих уроков, они не структурные, не
								фундаментальные, ты не знаешь, что нужно точно искать. Все это
								было как хобби. Поэтому захотелось именно пройти курсы, получить
								поддержку и обратную связь, получить знания о профессии.
							</Typography>
						</Box>
					</Stack>
				</Container>
			</WithFadeEffectOnAppearChildren>
			<Footer darkBackground={false} />
		</>
	);
};
