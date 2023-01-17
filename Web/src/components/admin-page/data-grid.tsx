import { Box } from '@mui/material';
import React from 'react';
import { DataGrid as DataGridMui } from '@mui/x-data-grid';

interface DataGridProps {
  rows: any;
  columns: any;
}

export const DataGrid = (props: DataGridProps) => {
  return (
    <Box sx={{ height: 400, width: '100%' }}>
						<DataGridMui
							autoHeight
							// autoPageSize
							checkboxSelection
							disableSelectionOnClick
							sx={{
								color: 'secondary',
								backgroundColor: 'secondary',
							}}
							columns={props.columns}
							rows={props.rows}
						/>
					</Box>
  )
}