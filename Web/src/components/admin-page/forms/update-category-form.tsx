import { Box, TextField, Button } from "@mui/material";
import React from "react";
import { AdminUiStoresContext } from "../../ui-stores/admin.ui-store";

export const UpdateCategoryForm = ({onClose}) => {
  const uiStorages = React.useContext(AdminUiStoresContext);
  const [selectedRow] = uiStorages.selectedRows;

  const [categoryName, setCategoryName] = React.useState(selectedRow.name);

	async function sendUpdateRequest() {
    const [rowId] = uiStorages.selectedRowsIds;
		await uiStorages.update({
      name: categoryName}, rowId);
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
				onClick={() => sendUpdateRequest()}
			>
				Update Category
			</Button>
			<Button 
			variant='contained'
			onClick={onClose}>
				Close
			</Button>
		</Box>
	);
}