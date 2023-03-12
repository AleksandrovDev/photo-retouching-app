import { Box, TextField, Button, Typography } from "@mui/material";
import React from "react";
import { AdminUiStoresContext } from "../../ui-stores/admin.ui-store";

export const CreateCategoryForm = (props) => {
  const uiStorages = React.useContext(AdminUiStoresContext);

  const [categoryName, setCategoryName] = React.useState('');

	async function sendCreateRequest() {
		await uiStorages.create({name: categoryName});
	}

	return (
		<Box
			display={'flex'}
			flexDirection={'column'}
		>
			<TextField
				label={'Name'}
				value={categoryName}
				onClick={(e) => e.stopPropagation()}
				onChange={(e) => setCategoryName(e.target.value)}
				margin='dense'
			></TextField>

			<Button
				variant='contained'
				onClick={() => sendCreateRequest()}
			>
				Create Category
			</Button>
			
			<Button variant='contained' onClick={props.onClose}>Close</Button>
		</Box>
	);
};