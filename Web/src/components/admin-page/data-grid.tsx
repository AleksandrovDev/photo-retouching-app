import { Box } from '@mui/material';
import React from 'react';
import { DataGrid as DataGridMui } from '@mui/x-data-grid';
import { observer } from 'mobx-react-lite';
import { AdminUiStoresContext } from '../ui-stores/admin.ui-store';

interface DataGridProps {
	rows: any;
	columns: any;
}

export const DataGrid = observer((props: DataGridProps) => {
	const uiStorages = React.useContext(AdminUiStoresContext);
	return (
		<Box sx={{ height: 400, width: '100%' }}>
			<DataGridMui
				// autoHeight
				checkboxSelection
				disableSelectionOnClick
				columns={props.columns}
				rows={props.rows}
				onSelectionModelChange={(selectionModel, details) => uiStorages.setSelectedRows(selectionModel)}
			/>
		</Box>
	);
});
