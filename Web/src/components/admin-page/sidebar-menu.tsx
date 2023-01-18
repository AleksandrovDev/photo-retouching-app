import {
	List,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	ListSubheader,
} from '@mui/material';
import React, { ReactElement } from 'react';

export interface SidebarMenuProps {
	options: SidebarOption[];
}

interface SidebarOption {
	icon?: ReactElement;
	name: string;
	action: () => void;
}

export const SidebarMenu = (props: SidebarMenuProps) => {
	const { options } = props;
	return (
		<List>
			<ListSubheader
				component={'p'}
				disableGutters
				inset
			>
				Menu for Admin
			</ListSubheader>
			{options.map((option: SidebarOption) => (
				<ListItemButton
					onClick={() => option.action()}
					key={option.name}
				>
					<ListItemIcon sx={{ color: (theme) => theme.palette.accent.main }}>
						{option.icon}
					</ListItemIcon>
					<ListItemText
						primary={option.name}
						primaryTypographyProps={{
							color: (theme) => theme.palette.accent.main,
							fontSize: '1.2em',
						}}
					></ListItemText>
				</ListItemButton>
			))}
		</List>
	);
};
